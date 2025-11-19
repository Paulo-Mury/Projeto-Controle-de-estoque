import pandas as pd
import os

def gerar_dashboard(df_vendas, df_produtos):
    """
    Gera o JSON do dashboard principal.
    """
    # Faturamento anual
    faturamento_anual = df_vendas['valor_total'].sum() if not df_vendas.empty else 0

    # Faturamento mensal
    if not df_vendas.empty:
        df_vendas['mes'] = df_vendas['data_venda'].dt.strftime('%m/%Y')
        faturamento_mensal = df_vendas.groupby('mes')['valor_total'].sum().reset_index()
        mensal = faturamento_mensal.to_dict(orient='records')
    else:
        mensal = []

    # Produtos mais vendidos
    if not df_vendas.empty:
        produtos_vendidos = df_vendas.groupby('produto_id')['quantidade'].sum().reset_index()
        produtos_vendidos = produtos_vendidos.merge(df_produtos, left_on='produto_id', right_on='id', how='left')
        produtos = produtos_vendidos[['nome', 'quantidade']].to_dict(orient='records')
    else:
        produtos = []

    return {
        "anual": float(faturamento_anual),
        "mensal": mensal,
        "produtos": produtos
    }


def gerar_crescimento_anos():
    """
    Lê a planilha faturamento.xlsx e retorna dados de crescimento de 2022, 2023 e 2024.
    Retorna um dicionário: {2022: [...], 2023: [...], 2024: [...]}
    """
    caminho = os.path.join(os.getcwd(), "faturamento.xlsx")
    if not os.path.exists(caminho):
        raise FileNotFoundError(f"{caminho} não encontrado!")

    # Lê a planilha
    df = pd.read_excel(caminho)
# Converte a coluna mes_venda para datetime
    df["mes_venda"] = pd.to_datetime(df["mes_venda"], format="%Y-%m", errors="coerce")
# Remove linhas com datas inválidas
    df = df.dropna(subset=["mes_venda"])
# Cria coluna ano
    df["ano"] = df["mes_venda"].dt.year
    anos = [2022, 2023, 2024]
    resultado = {}

    for ano in anos:
        df_ano = df[df['ano'] == ano]
        if df_ano.empty:
            resultado[ano] = []
            continue
        df_ano['mes'] = df_ano['mes_venda'].dt.strftime('%m/%Y')
        crescimento = df_ano.groupby('mes')['valor_total'].sum().reset_index()
        crescimento.rename(columns={'valor_total': 'valor_total'}, inplace=True)
        resultado[ano] = crescimento.to_dict(orient='records')

    return resultado
