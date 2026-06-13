# Publicar A&A STREET com pagamentos reais

## O que fica ativo

- Apple Pay e cartão via Stripe Checkout.
- MB WAY manual para `+351 932 297 991`.
- Notificação Slack só depois do evento `checkout.session.completed`.
- Notificação Slack de pedido pendente quando o cliente escolhe MB WAY manual.
- Morada enviada para o Stripe como dados de entrega do pagamento.
- Promo code local `AA10`, aplicado no servidor antes de criar o pagamento.

## Como o dinheiro entra

- MB WAY: o cliente faz o pagamento manual para `+351 932 297 991`.
- Cartão e Apple Pay: o cliente paga no Stripe Checkout; o dinheiro cai no saldo Stripe e depois é transferido para o IBAN configurado na conta Stripe.
- Apple Pay não funciona por número de telemóvel nem por IBAN direto no site. É uma carteira digital ligada a cartões; o recebimento para a marca acontece via Stripe/payout bancário.

## Variáveis secretas no Netlify

Configura em Site configuration > Environment variables:

- `STRIPE_SECRET_KEY`: chave secreta da tua conta Stripe.
- `STRIPE_WEBHOOK_SECRET`: segredo do webhook criado no Stripe.
- `SLACK_WEBHOOK_URL`: webhook do canal Slack onde queres receber alertas.
- `STORE_MBWAY_PHONE`: `+351 932 297 991`.
- `STORE_PAYOUT_IBAN`: `PT50356000019001882776264`.

No Stripe, configura a conta bancária de recebimento/payout com o IBAN:

`PT50356000019001882776264`

## Webhook no Stripe

Cria um endpoint no Stripe para:

`https://TEU-SITE.netlify.app/.netlify/functions/stripe-webhook`

Evento necessário:

- `checkout.session.completed`

## Publicação recomendada

Para esta fase, publica a pasta `aa-street-site` como um projeto Netlify com funções. O `netlify.toml` já aponta:

- site estático: `.`
- funções: `netlify/functions`

Depois de publicar:

1. Abre `carrinho.html`.
2. Adiciona uma peça.
3. Testa cartão/Apple Pay em modo de teste Stripe.
4. Testa MB WAY manual e confirma se recebes o alerta Slack de pedido pendente.
