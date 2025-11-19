from flask import Flask, request, jsonify
from flask_cors import CORS
import pymysql
import bcrypt
from dotenv import load_dotenv
import os
import pandas as pd
from Dashboard_Prod import gerar_dashboard

app = Flask(__name__)
CORS(app)
load_dotenv()

# ----- Conexão MySQL -----
def get_db_connection():
    return pymysql.connect(
        host=os.getenv("DB_HOST"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME"),
        port=int(os.getenv("DB_PORT")),
        cursorclass=pymysql.cursors.DictCursor
    )

def get_cursor():
    conn = get_db_connection()
    return conn, conn.cursor()

# ----- Rotas de dashboard -----
@app.route('/api/faturamento', methods=['GET'])
def faturamento():
    try:
        from sqlalchemy import create_engine
        engine = create_engine(
            f"mysql+pymysql://{os.getenv('DB_USER')}:{os.getenv('DB_PASSWORD')}@"
            f"{os.getenv('DB_HOST')}:{os.getenv('DB_PORT')}/{os.getenv('DB_NAME')}"
        )

        df_vendas = pd.read_sql("SELECT * FROM vendas", engine)
        df_produtos = pd.read_sql("SELECT id, nome FROM produtos", engine)

        if 'data_venda' in df_vendas.columns:
            df_vendas['data_venda'] = pd.to_datetime(df_vendas['data_venda'], errors='coerce')
            df_vendas = df_vendas.dropna(subset=['data_venda'])
            # Agrupa por mês/ano
            df_vendas['mes_ano'] = df_vendas['data_venda'].dt.strftime('%b/%Y').str.upper()  # JAN/2023
            mensal = df_vendas.groupby('mes_ano')['valor_total'].sum().reset_index()
        else:
            mensal = pd.DataFrame(columns=['mes_ano', 'valor_total'])

        # Faturamento anual
        faturamento_anual = df_vendas['valor_total'].sum() if not df_vendas.empty else 0

        # Produtos
        produtos = df_produtos.to_dict(orient='records')

        resultado = {
            "anual": float(faturamento_anual),
            "mensal": mensal.to_dict(orient='records'),
            "produtos": produtos
        }

        return jsonify(resultado), 200

    except Exception as e:
        return jsonify({"erro": str(e)}), 500


@app.route("/api/crescimento-anos", methods=["GET"])
def crescimento_anos():
    anos = [2022, 2023, 2024]
    crescimento_planilhas = {}

    meses_abrev = ["JAN","FEV","MAR","ABR","MAI","JUN","JUL","AGO","SET","OUT","NOV","DEZ"]

    for ano in anos:
        path = f"faturamento_{ano}.xlsx"
        try:
            df_fat = pd.read_excel(path)
            # Converte a coluna mes_venda para datetime
            df_fat['mes_venda'] = pd.to_datetime(df_fat['mes_venda'], format="%Y-%m", errors="coerce")
            df_fat = df_fat.dropna(subset=['mes_venda'])

            # Extrai o mês abreviado
            df_fat['mes_abrev'] = df_fat['mes_venda'].dt.month.apply(lambda x: meses_abrev[x-1])

            crescimento_planilhas[ano] = {
                "meses": df_fat['mes_abrev'].tolist(),
                "valores": df_fat['valor_total'].tolist()
            }
        except FileNotFoundError:
            crescimento_planilhas[ano] = {"meses": [], "valores": []}
        except Exception as e:
            print(f"Erro ao ler faturamento_{ano}.xlsx:", e)
            crescimento_planilhas[ano] = {"meses": [], "valores": []}

    return jsonify(crescimento_planilhas), 200

@app.route('/dashboard', methods=['GET'])
def dashboard():
    try:
        from sqlalchemy import create_engine
        engine = create_engine(
            f"mysql+pymysql://{os.getenv('DB_USER')}:{os.getenv('DB_PASSWORD')}@"
            f"{os.getenv('DB_HOST')}:{os.getenv('DB_PORT')}/{os.getenv('DB_NAME')}"
        )

        df_vendas = pd.read_sql("SELECT * FROM vendas", engine)
        df_produtos = pd.read_sql("SELECT id, nome FROM produtos", engine)

        resultado = gerar_dashboard(df_vendas, df_produtos)
        return jsonify(resultado), 200

    except Exception as e:
        return jsonify({'erro': str(e)}), 500

# ----- Rotas de login e usuários -----
@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    login = data.get('login')
    senha = data.get('senha')

    conn, cursor = get_cursor()
    cursor.execute("SELECT senha FROM usuarios WHERE login=%s", (login,))
    result = cursor.fetchone()
    cursor.close()
    conn.close()

    if not result:
        return jsonify({'error': 'Login ou senha incorreto'}), 401

    hashed_senha = result['senha']
    if bcrypt.checkpw(senha.encode('utf-8'), hashed_senha.encode('utf-8')):
        return '', 200
    else:
        return jsonify({'error': 'Login ou senha incorreto!'}), 401

@app.route('/usuarios', methods=['GET'])
def listar_usuarios():
    conn, cursor = get_cursor()
    cursor.execute("SELECT login, senha FROM usuarios")
    resultado = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(resultado), 200

@app.route('/cadastrar', methods=['POST'])
def cadastrar():
    data = request.get_json()
    login = data.get('login')
    senha = data.get('senha')

    conn, cursor = get_cursor()
    cursor.execute("SELECT * FROM usuarios WHERE login=%s", (login,))
    if cursor.fetchone():
        cursor.close()
        conn.close()
        return jsonify({'error': 'Login já existente!'}), 400

    hashed_senha = bcrypt.hashpw(senha.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
    cursor.execute("INSERT INTO usuarios (login, senha) VALUES (%s, %s)", (login, hashed_senha))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'message': 'Usuário cadastrado com sucesso!'}), 200

@app.route('/usuarios/<login>', methods=['DELETE'])
def remover_usuario(login):
    conn, cursor = get_cursor()
    cursor.execute("DELETE FROM usuarios WHERE login=%s", (login,))
    conn.commit()
    cursor.close()
    conn.close()
    return '', 204

# ----- Rotas de produtos -----
@app.route('/produtos', methods=['POST'])
def cadastrar_produto():
    data = request.get_json()
    nome = data.get('nome')
    quantidade = data.get('quantidade')
    preco = float(data.get('preco'))

    if not nome or quantidade is None or preco is None:
        return jsonify({'error': 'Todos os campos são obrigatórios!'}), 400

    conn, cursor = get_cursor()
    cursor.execute("INSERT INTO produtos (nome, quantidade, preco) VALUES (%s, %s, %s)",
                   (nome, quantidade, preco))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'message': 'Produto cadastrado com sucesso!'}), 200

@app.route('/produtos/<int:id>', methods=['DELETE'])
def remover_produto(id):
    conn, cursor = get_cursor()
    cursor.execute("DELETE FROM produtos WHERE id=%s", (id,))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({"message": "Produto removido com sucesso!"}), 200

@app.route('/produtos/<int:id>', methods=['PUT'])
def atualizar_produto(id):
    data = request.get_json()
    quantidade = data.get('quantidade')
    if quantidade is None:
        return jsonify({'error': 'Quantidade obrigatória'}), 400

    conn, cursor = get_cursor()
    cursor.execute("UPDATE produtos SET quantidade=%s WHERE id=%s", (quantidade, id))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'message': 'Quantidade atualizada!'})

@app.route('/produtos', methods=['GET'])
def listar_produtos():
    conn, cursor = get_cursor()
    cursor.execute("SELECT id, nome, quantidade, preco FROM produtos")
    resultado = cursor.fetchall()
    cursor.close()
    conn.close()

    for item in resultado:
        item['preco'] = float(item['preco']) if item['preco'] is not None else 0.0

    return jsonify(resultado), 200

# ----- Rotas de vendas -----
@app.route('/vendas', methods=['POST'])
def registrar_venda():
    data = request.get_json()
    itens = data.get('itens')

    if not itens or not isinstance(itens, list):
        return jsonify({'error': 'Carrinho vazio ou formato inválido!'}), 400

    conn, cursor = get_cursor()
    try:
        for item in itens:
            produto_id = item.get('id')
            quantidade = item.get('quantidade')

            cursor.execute("SELECT preco, quantidade FROM produtos WHERE id=%s", (produto_id,))
            produto = cursor.fetchone()
            if not produto:
                return jsonify({'error': f'Produto com ID {produto_id} não encontrado!'}), 404

            preco_unitario = float(produto['preco'])
            estoque_atual = int(produto['quantidade'])

            if estoque_atual < quantidade:
                return jsonify({'error': f'Estoque insuficiente para o produto ID {produto_id}'}), 400

            valor_total = preco_unitario * quantidade

            cursor.execute("""
                INSERT INTO vendas (produto_id, quantidade, valor_unitario, valor_total, data_venda)
                VALUES (%s, %s, %s, %s, NOW())
            """, (produto_id, quantidade, preco_unitario, valor_total))

            novo_estoque = estoque_atual - quantidade
            cursor.execute("UPDATE produtos SET quantidade=%s WHERE id=%s", (novo_estoque, produto_id))

        conn.commit()
        return jsonify({'message': 'Compra confirmada com sucesso!'}), 200

    finally:
        cursor.close()
        conn.close()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
 

