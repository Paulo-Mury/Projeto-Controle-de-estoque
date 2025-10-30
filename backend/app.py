from flask import Flask, request, jsonify
from flask_cors import CORS
import pymysql
import bcrypt
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# Função para criar conexão com MySQL
def get_db_connection():
    return pymysql.connect(
        host=os.getenv("DB_HOST"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME"),
        port=int(os.getenv("DB_PORT", 3306)),
        cursorclass=pymysql.cursors.DictCursor
    )

# ====================== Usuários ======================

@app.route('/usuarios', methods=['GET'])
def listar_usuarios():
    conn = get_db_connection()
    with conn.cursor() as cursor:
        cursor.execute("SELECT login, senha FROM usuarios")
        usuarios = cursor.fetchall()
    conn.close()
    # retorna nome e senha como o app espera
    return jsonify([{"nome": u["login"], "senha": u["senha"]} for u in usuarios]), 200

@app.route('/cadastrar', methods=['POST'])
def cadastrar_usuario():
    data = request.get_json()
    login = data.get('login')
    senha = data.get('senha')

    if not login or not senha:
        return jsonify({"error": "Login e senha obrigatórios"}), 400

    conn = get_db_connection()
    with conn.cursor() as cursor:
        cursor.execute("SELECT * FROM usuarios WHERE login=%s", (login,))
        if cursor.fetchone():
            conn.close()
            return jsonify({"error": "Login já existente"}), 400

        hashed = bcrypt.hashpw(senha.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
        cursor.execute("INSERT INTO usuarios (login, senha) VALUES (%s, %s)", (login, hashed))
        conn.commit()
    conn.close()
    return jsonify({"message": "Usuário cadastrado com sucesso!"}), 200

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    login = data.get('login')
    senha = data.get('senha')

    if not login or not senha:
        return jsonify({"error": "Login e senha obrigatórios"}), 400

    conn = get_db_connection()
    with conn.cursor() as cursor:
        cursor.execute("SELECT senha FROM usuarios WHERE login=%s", (login,))
        usuario = cursor.fetchone()
    conn.close()

    if not usuario:
        return jsonify({"error": "Login ou senha incorreto"}), 401

    if bcrypt.checkpw(senha.encode('utf-8'), usuario["senha"].encode('utf-8')):
        return '', 200
    else:
        return jsonify({"error": "Login ou senha incorreto"}), 401

@app.route('/usuarios/<login>', methods=['DELETE'])
def remover_usuario(login):
    conn = get_db_connection()
    with conn.cursor() as cursor:
        cursor.execute("DELETE FROM usuarios WHERE login=%s", (login,))
        conn.commit()
    conn.close()
    return '', 204

# ====================== Produtos ======================

@app.route('/produtos', methods=['GET'])
def listar_produtos():
    conn = get_db_connection()
    with conn.cursor() as cursor:
        cursor.execute("SELECT id, nome, quantidade, preco FROM produtos")
        produtos = cursor.fetchall()
    conn.close()
    return jsonify(produtos), 200

@app.route('/produtos', methods=['POST'])
def cadastrar_produto():
    data = request.get_json()
    nome = data.get('nome')
    quantidade = data.get('quantidade')
    preco = data.get('preco')

    if not nome or quantidade is None or preco is None:
        return jsonify({"error": "Todos os campos são obrigatórios"}), 400

    conn = get_db_connection()
    with conn.cursor() as cursor:
        cursor.execute("INSERT INTO produtos (nome, quantidade, preco) VALUES (%s, %s, %s)",
                       (nome, quantidade, preco))
        conn.commit()
    conn.close()
    return jsonify({"message": "Produto cadastrado com sucesso!"}), 200

@app.route('/produtos/<int:id>', methods=['DELETE'])
def remover_produto(id):
    conn = get_db_connection()
    with conn.cursor() as cursor:
        cursor.execute("DELETE FROM produtos WHERE id=%s", (id,))
        conn.commit()
    conn.close()
    return jsonify({"message": "Produto removido com sucesso!"}), 200

@app.route('/produtos/<int:id>', methods=['PUT'])
def atualizar_produto(id):
    data = request.get_json()
    quantidade = data.get('quantidade')

    if quantidade is None:
        return jsonify({"error": "Quantidade obrigatória"}), 400

    conn = get_db_connection()
    with conn.cursor() as cursor:
        cursor.execute("UPDATE produtos SET quantidade=%s WHERE id=%s", (quantidade, id))
        conn.commit()
    conn.close()
    return jsonify({"message": "Quantidade atualizada!"}), 200

# ====================== Rodar servidor ======================

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
