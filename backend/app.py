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

# Conexão com MySQL RDS
db = pymysql.connect(
    host=os.getenv("DB_HOST"),
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD"),
    database=os.getenv("DB_NAME"),
    port=int(os.getenv("DB_PORT"))
)

cursor = db.cursor()

# Rota para login
@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    login = data.get('login')
    senha = data.get('senha')

    # Buscar usuário no banco
    cursor.execute("SELECT senha FROM usuarios WHERE login=%s", (login,))
    result = cursor.fetchone()

    if not result:
        return jsonify({'error': 'Login ou senha incorreto'}), 401

    hashed_senha = result[0]

    # Verificar senha
    if bcrypt.checkpw(senha.encode('utf-8'), hashed_senha.encode('utf-8')):
        return '', 200
    else:
        return jsonify({'error': 'Login ou senha incorreto!'}), 401

# Rota para listar usuários
@app.route('/usuarios', methods=['GET'])
def listar_usuarios():
    cursor.execute("SELECT login, senha FROM usuarios")
    resultado = cursor.fetchall()
    usuarios = [{"nome": row[0], "senha": row[1]} for row in resultado]
    return jsonify(usuarios), 200


# Rota para cadastro de usuário
@app.route('/cadastrar', methods=['POST'])
def cadastrar():
    data = request.get_json()
    login = data.get('login')
    senha = data.get('senha')

    cursor.execute("SELECT * FROM usuarios WHERE login=%s", (login,))
    if cursor.fetchone():
        return jsonify({'error': 'Login já existente!'}), 400

    # Hash da senha
    hashed_senha = bcrypt.hashpw(senha.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

    cursor.execute("INSERT INTO usuarios (login, senha) VALUES (%s, %s)", (login, hashed_senha))
    db.commit()

    return jsonify({'message': 'Usuário cadastrado com sucesso!'}), 200

# Rota para remover usuário
@app.route('/usuarios/<login>', methods=['DELETE'])
def remover_usuario(login):
    cursor.execute("DELETE FROM usuarios WHERE login=%s", (login,))
    db.commit()
    return '', 204

#Cadastro de produto
@app.route('/produtos', methods=['POST'])
def cadastrar_produto():
    data = request.get_json()
    nome = data.get('nome')
    quantidade = data.get('quantidade')
    preco = data.get('preco')

    if not nome or quantidade is None or preco is None:
        return jsonify({'error': 'Todos os campos são obrigatórios!'}), 400
    
    cursor.execute("INSERT INTO produtos (nome, quantidade, preco) VALUES (%s, %s, %s)",
                  (nome, quantidade, preco))

    db.commit()
    return jsonify({'message': 'Produto cadastrado com sucesso!'}), 200

# Remover produto
@app.route('/produtos/<int:id>', methods=['DELETE'])
def remover_produto(id):
    cursor.execute("DELETE FROM produtos WHERE id=%s", (id,))
    db.commit()
    return jsonify({"message": "Produto removido com sucesso!"}), 200

#Atualizar quantidade
@app.route('/produtos/<int:id>', methods = ['PUT'])
def atualizar_produto(id):
    data = request.get_json()
    quantidade = data.get('quantidade')
    if quantidade is None:
        return jsonify({'error': 'Quantidade obrigatória'}), 400
    
    cursor.execute("UPDATE produtos SET quantidade=%s WHERE id=%s", (quantidade, id))
    db.commit()
    return jsonify({'message': 'Quantidade atualizada!'})

# Listar produtos
@app.route('/produtos', methods=['GET'])
def listar_produtos():
    cursor.execute("SELECT id, nome, quantidade, preco FROM produtos")
    resultado = cursor.fetchall()
    produtos = [{"id": row[0], "nome": row[1], "quantidade": row[2], "preco": float(row[3])} for row in resultado]
    return jsonify(produtos), 200

# ---------------- Dashboard ----------------
@app.route('/dashboard', methods=['GET'])
def dashboard():
    df_vendas = pd.read_sql("SELECT * FROM vendas", db)
    df_produtos = pd.read_sql("SELECT id, nome FROM produtos", db)
    resultado = gerar_dashboard(df_vendas, df_produtos)
    return jsonify(resultado), 200

@app.route('/vendas', methods=['POST'])
def registrar_venda():
    data = request.get_json()
    itens = data.get('itens')  # lista de produtos [{id, quantidade}, ...]

    if not itens or not isinstance(itens, list):
        return jsonify({'error': 'Carrinho vazio ou formato inválido!'}), 400

    for item in itens:
        produto_id = item.get('id')
        quantidade = item.get('quantidade')

        # Verifica se o produto existe
        cursor.execute("SELECT preco, quantidade FROM produtos WHERE id=%s", (produto_id,))
        produto = cursor.fetchone()
        if not produto:
            return jsonify({'error': f'Produto com ID {produto_id} não encontrado!'}), 404

        preco_unitario = float(produto[0])
        estoque_atual = int(produto[1])

        if estoque_atual < quantidade:
            return jsonify({'error': f'Estoque insuficiente para o produto ID {produto_id}'}), 400

        valor_total = preco_unitario * quantidade

        # Inserir venda
        cursor.execute("""
            INSERT INTO vendas (produto_id, quantidade, valor_unitario, valor_total)
            VALUES (%s, %s, %s, %s)
        """, (produto_id, quantidade, preco_unitario, valor_total))

        # Atualizar estoque
        novo_estoque = estoque_atual - quantidade
        cursor.execute("UPDATE produtos SET quantidade=%s WHERE id=%s", (novo_estoque, produto_id))

    db.commit()
    return jsonify({'message': 'Compra confirmada com sucesso!'}), 200


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
