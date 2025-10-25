from flask import Flask, request, jsonify
import pandas as pd

app = Flask(__name__)

@app.route('/analise', methods=['POST'])
def analise():
    # Recebe os dados JSON do app
    dados = request.get_json()

    if not dados or 'vendas' not in dados:
        return jsonify({"erro": "Nenhum dado recebido"}), 400

    # Converte a lista de vendas em DataFrame
    df = pd.DataFrame(dados['vendas'])

    # --- Faz as análises ---
    faturamento_total = df['valorTotal'].sum()
    produto_top = df.groupby('produtoId')['quantidade'].sum().idxmax()
    produto_bottom = df.groupby('produtoId')['quantidade'].sum().idxmin()

    funcionario_top = df.groupby('funcionario')['valorTotal'].sum().idxmax()
    funcionario_bottom = df.groupby('funcionario')['valorTotal'].sum().idxmin()

    resultado = {
        "faturamento_total": round(faturamento_total, 2),
        "produto_mais_vendido": int(produto_top),
        "produto_menos_vendido": int(produto_bottom),
        "funcionario_top": funcionario_top,
        "funcionario_bottom": funcionario_bottom
    }

    return jsonify(resultado)

if __name__ == '__main__':
    # Executa o servidor local na porta 5000
    app.run(host='0.0.0.0', port=5000)
