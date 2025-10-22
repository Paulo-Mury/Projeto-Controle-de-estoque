from flask import Flask, request, jsonify
from flask_cors import CORS
import pymysql
import bcrypt

app = Flask(__name__)
CORS(app)

# Conexão com MySQL
db = pymysql.connect(
    host='localhost',
    user='root',
    password='',
    database='app_login'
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
        return jsonify({'error': 'Login não encontrado!'}), 404

    hashed_senha = result[0]

    # Verificar senha
    if bcrypt.checkpw(senha.encode('utf-8'), hashed_senha.encode('utf-8')):
        return jsonify({'message': 'Login realizado com sucesso!'}), 200
    else:
        return jsonify({'error': 'Senha incorreta!'}), 401


# Rota para cadastro de usuário
@app.route('/cadastrar', methods=['POST'])
def cadastrar():
    data = request.get_json()
    login = data.get('login')
    senha = data.get('senha')

    # Verificar se login já existe
    cursor.execute("SELECT * FROM usuarios WHERE login=%s", (login,))
    if cursor.fetchone():
        return jsonify({'error': 'Login já existente!'}), 400

    # Criptografar senha
    hashed_senha = bcrypt.hashpw(senha.encode('utf-8'), bcrypt.gensalt())

    # Inserir no banco
    cursor.execute("INSERT INTO usuarios (login, senha) VALUES (%s, %s)", (login, hashed_senha))
    db.commit()

    return jsonify({'message': 'Usuário cadastrado com sucesso!'}), 200

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
