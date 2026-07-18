document.getElementById('formOrcamento').addEventListener('submit', function(event) {
            event.preventDefault(); // Impede a página de recarregar

            // INSIRA O WHATSAPP DA GRÁFICA AQUI (Apenas números, incluindo o DDD)
            // Exemplo: 5511999999999
            const numeroWhatsapp = "5500999999999"; 

            // Captura os valores digitados pelo cliente
            const nome = document.getElementById('nome').value;
            const produto = document.getElementById('produto').value;
            const detalhes = document.getElementById('detalhes').value;

            // Monta a mensagem formatada para o WhatsApp
            const textoMensagem = `Olá, Juliart! Gostaria de um orçamento.%0A%0A` +
                                 `*Nome:* ${encodeURIComponent(nome)}%0A` +
                                 `*Produto:* ${encodeURIComponent(produto)}%0A` +
                                 `*Detalhes/Quantidade:* ${encodeURIComponent(detalhes)}`;

            // URL oficial da API do WhatsApp
            const urlWhatsapp = `https://api.whatsapp.com/send?phone=${numeroWhatsapp}&text=${textoMensagem}`;

            // Abre a conversa em uma nova aba do navegador
            window.open(urlWhatsapp, '_blank');
        });