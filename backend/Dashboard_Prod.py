import pandas as pd
from datetime import datetime
import pytz

def gerar_dashboard(df_vendas, df_produtos):
    tz = pytz.timezone("America/Sao_Paulo")
    agora = datetime.now(tz)

    faturamento_anual = df_vendas['valor_total'].sum() if not df_vendas.empty else 0

    if not df_vendas.empty:
        df_vendas['data_venda'] = pd.to_datetime(df_vendas['data_venda'])
        df_vendas['data_venda'] = df_vendas['data_venda'].dt.tz_localize('UTC').dt.tz_convert(tz)
        
        vendas_mes_atual = df_vendas[df_vendas['data_venda'].dt.month == agora.month]
        faturamento_mensal = vendas_mes_atual['valor_total'].sum()

        prod_agrupado = df_vendas.groupby('produto_id').agg({'quantidade':'sum','valor_total':'sum'}).reset_index()
        produto_top = prod_agrupado.sort_values('quantidade', ascending=False).iloc[0]
        nome_produto_top = df_produtos.loc[df_produtos['id']==produto_top['produto_id'],'nome'].values[0]
        produto_mais_vendido = {
            'nome': nome_produto_top,
            'quantidade': int(produto_top['quantidade']),
            'valor_total': float(produto_top['valor_total'])
        }
    else:
        faturamento_mensal = 0
        produto_mais_vendido = {'nome': None, 'quantidade': 0, 'valor_total': 0}

    return {
        'faturamento_mensal': float(faturamento_mensal),
        'faturamento_anual': float(faturamento_anual),
        'produto_mais_vendido': produto_mais_vendido
    }

