from flask import Flask, request, jsonify
from flask_cors import CORS
import pymysql
import bcrypt
from dotenv import load_dotenv
import os
import pandas as pd
from sqlalchemy import create_engine
from Dashboard_Prod import gerar_dashboard

app = Flask(__name__)
CORS(app)
load_dotenv()

# ----- Conexão com MySQL -----
def get_db_connection():
    return pymysql.connect(
        host=os.getenv("DB_HOST"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME"),
        port=int(os.getenv("DB_PORT")),
        cursorclass=pymysql.cursors.DictCursor
    )

db = get_db_connection()

def get_cursor():
    global db
    try:
        db.ping(reconnect=True)
    except:
        db = get_db_connection()
    return db.cursor()


# ----- Conexão SQLAlchemy (compatível com pandas) -----
engine = create_engine(
    f"mysql+pymysql://{os.getenv('DB_USER')}:{os.getenv('DB_PASSWORD')}@{os.getenv('DB_HOST')}/{os.getenv('DB_NAME')}"
)


# ----- Rotas -----

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    login = data.get('login')
    senha = data.get('senha')

    cursor = get_cursor()
    cursor.execute("SELECT senha FROM usuarios WHERE login=%s", (login,))
    result = cursor.fetchone()

    if not result:
        return jsonify({'error': 'Login ou senha incorreto'}), 401

    hashed_senha = result['senha']

    if bcrypt.checkpw(senha.encode('utf-8'), hashed_senha.encode('utf-8')):
        return '', 200
    else:
        return jsonify({'error': 'Login ou senha incorreto!'}), 401


@app.route('/usuarios', methods=['GET'])
def listar_usuarios():
    cursor = get_cursor()
    cursor.execute("SELECT login, senha FROM usuarios")
    resultado = cursor.fetchall()
    return jsonify(resultado), 200


@app.route('/cadastrar', methods=['POST'])
def cadastrar():
    data = request.get_json()
    login = data.get('login')
    senha = data.get('senha')

    cursor = get_cursor()
    cursor.execute("SELECT * FROM usuarios WHERE login=%s", (login,))
    if cursor.fetchone():
        return jsonify({'error': 'Login já existente!'}), 400

    hashed_senha = bcrypt.hashpw(senha.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

    cursor.execute("INSERT INTO usuarios (login, senha) VALUES (%s, %s)", (login, hashed_senha))
    db.commit()

    return jsonify({'message': 'Usuário cadastrado com sucesso!'}), 200


@app.route('/usuarios/<login>', methods=['DELETE'])
def remover_usuario(login):
    cursor = get_cursor()
    cursor.execute("DELETE FROM usuarios WHERE login=%s", (login,))
    db.commit()
    return '', 204


@app.route('/produtos', methods=['POST'])
def cadastrar_produto():
    data = request.get_json()
    nome = data.get('nome')
    quantidade = data.get('quantidade')
    preco = float(data.get('preco'))

    if not nome or quantidade is None or preco is None:
        return jsonify({'error': 'Todos os campos são obrigatórios!'}), 400
    
    cursor = get_cursor()
    cursor.execute("INSERT INTO produtos (nome, quantidade, preco) VALUES (%s, %s, %s)",
                  (nome, quantidade, preco))

    db.commit()
    return jsonify({'message': 'Produto cadastrado com sucesso!'}), 200


@app.route('/produtos/<int:id>', methods=['DELETE'])
def remover_produto(id):
    cursor = get_cursor()
    cursor.execute("DELETE FROM produtos WHERE id=%s", (id,))
    db.commit()
    return jsonify({"message": "Produto removido com sucesso!"}), 200


@app.route('/produtos/<int:id>', methods=['PUT'])
def atualizar_produto(id):
    data = request.get_json()
    quantidade = data.get('quantidade')
    if quantidade is None:
        return jsonify({'error': 'Quantidade obrigatória'}), 400
    
    cursor = get_cursor()
    cursor.execute("UPDATE produtos SET quantidade=%s WHERE id=%s", (quantidade, id))
    db.commit()
    return jsonify({'message': 'Quantidade atualizada!'})


@app.route('/produtos', methods=['GET'])
def listar_produtos():
    cursor = get_cursor()
    cursor.execute("SELECT id, nome, quantidade, preco FROM produtos")
    resultado = cursor.fetchall()

    for item in resultado:
        item['preco'] = float(item['preco']) if item['preco'] is not None else 0.0

    return jsonify(resultado), 200



@app.route('/dashboard', methods=['GET'])
def dashboard():
    try:
        db = get_db_connection()
        df_vendas = pd.read_sql("SELECT * FROM vendas", db)
        df_produtos = pd.read_sql("SELECT id, nome FROM produtos", db)
        resultado = gerar_dashboard(df_vendas, df_produtos)
        db.close()
        return jsonify(resultado), 200
    except Exception as e:
        import traceback
        print("ERRO AO GERAR DASHBOARD:", e)
        traceback.print_exc()
        return jsonify({'error': 'Erro ao gerar dashboard', 'detalhe': str(e)}), 500




@app.route('/vendas', methods=['POST'])
def registrar_venda():
    data = request.get_json()
    itens = data.get('itens')

    if not itens or not isinstance(itens, list):
        return jsonify({'error': 'Carrinho vazio ou formato inválido!'}), 400

    cursor = get_cursor()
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
            VALUES (%s, %s, %s, %s)
        """, (produto_id, quantidade, preco_unitario, valor_total))

        novo_estoque = estoque_atual - quantidade
        cursor.execute("UPDATE produtos SET quantidade=%s WHERE id=%s", (novo_estoque, produto_id))

    db.commit()
    return jsonify({'message': 'Compra confirmada com sucesso!'}), 200


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
