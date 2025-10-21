from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required
from db import conectar_banco
import bcrypt
from dotenv import load_dotenv
import os

# =========================
# Configuração do Flask
# =========================
load_dotenv()
app = Flask(__name__)
CORS(app)

app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY")
jwt = JWTManager(app)

# =========================
# Rota de cadastro de usuário
# =========================
@app.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    nome = data.get("nome")
    usuario = data.get("usuario")
    senha = data.get("senha")

    if not nome or not usuario or not senha:
        return jsonify({"erro": "Preencha todos os campos"}), 400

    hashed = bcrypt.hashpw(senha.encode("utf-8"), bcrypt.gensalt())

    conn = conectar_banco()
    cursor = conn.cursor()
    try:
        cursor.execute(
            "INSERT INTO usuarios (nome, usuario, senha) VALUES (%s, %s, %s)",
            (nome, usuario, hashed.decode("utf-8"))
        )
        conn.commit()
    except Exception as e:
        return jsonify({"erro": str(e)}), 500
    finally:
        cursor.close()
        conn.close()

    return jsonify({"mensagem": "Usuário cadastrado com sucesso!"})

# =========================
# Rota de login
# =========================
@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    usuario = data.get("usuario")
    senha = data.get("senha")

    if not usuario or not senha:
        return jsonify({"erro": "Preencha todos os campos"}), 400

    conn = conectar_banco()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM usuarios WHERE usuario=%s", (usuario,))
    user = cursor.fetchone()
    cursor.close()
    conn.close()

    if user and bcrypt.checkpw(senha.encode("utf-8"), user["senha"].encode("utf-8")):
        token = create_access_token(identity=user["id"])
        return jsonify({"token": token, "nome": user["nome"], "usuario": user["usuario"]})
    else:
        return jsonify({"erro": "Usuário ou senha inválidos"}), 401

# =========================
# Rota protegida: listar usuários
# =========================
@app.route("/usuarios", methods=["GET"])
@jwt_required()
def listar_usuarios():
    conn = conectar_banco()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT id, nome, usuario FROM usuarios")
    usuarios = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(usuarios)

# =========================
# Rodar servidor
# =========================
if __name__ == "__main__":
    app.run(debug=True)
