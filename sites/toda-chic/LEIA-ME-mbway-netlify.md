# MB WAY na loja Toda Chic (Netlify + Stripe)

1. Netlify: arrasta `toda-chic-netlify.zip` para o site (Deploys > arrastar o zip).
2. Netlify > Site configuration > Environment variables > Add: nome `STRIPE_SECRET_KEY`, valor a chave secreta da Stripe (`sk_live_...`, ou `sk_test_...` para testar). Nunca a coloques no GitHub nem no chat.
3. Deploys > Trigger deploy > Deploy site (as variáveis só valem no deploy seguinte).
4. Testa com `sk_test_...`: junta uma peça ao saco, paga, confirma e vê o pagamento em Stripe > Pagamentos.

O preço é sempre lido do catálogo no servidor. A dona vê nome, morada e telemóvel em cada pagamento da Stripe. Esta versão não desconta stock sozinha.
