import mysql.connector
from mysql.connector import Error
from dotenv import load_dotenv
import os

load_dotenv()  # Carrega variáveis do .env

def conectar_banco():
    """Conecta ao banco MySQL usando variáveis do .env"""
    try:
        conexao = mysql.connector.connect(
            host=os.getenv("DB_HOST"),
            user=os.getenv("DB_USER"),
            password=os.getenv("DB_PASSWORD"),
            database=os.getenv("DB_NAME")
        )
        if conexao.is_connected():
            print("✅ Conexão bem-sucedida ao MySQL")
            return conexao
    except Error as e:
        print(f"❌ Erro ao conectar: {e}")
        return None
