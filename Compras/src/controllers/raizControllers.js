module.exports = {
    async raiz(req, res){
        const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="shortcut icon" type="imagex/png" href="https://www.qualitor.com.br/media/resize/1920x1920/blogpost/696/6644e3ac319c0.jpg">
    <title>Documentação de Api's</title>
    <style>
        body{
            background-color: #1e1e2e;
            color: #f5f5f5;
            font-family: Arial, Helvetica, sans-serif;
            margin: 0;
            padding: 20px;
            line-height: 1.6;
            font-size: 18px;
        }

        header{
            background-color: #3f7cff;
            padding: 15px;
            text-align: center;
            border-radius: 8px;
            
        }

        header h1{margin: 0;font-size: 28px;}
        main{max-width: 800px;margin: 20px auto;}
        section{margin-bottom: 25px;}

        article{
            background-color: #3f7cff;
            padding: 15px;
            border-radius: 10px;
            margin-bottom: 15px;
        }

        .boxe{
            display: inline-block;
            padding: 5px 10px;
            border-radius: 6px;
            font-weight: bold;
            margin-right: 8px;
        }

        .get{background-color: #00c500;color: black;}
        .post{background-color: #fbff1c;color: black;}
        .put{background-color: #ff8c00;color: black;}

        img{
            max-width: 100%;
            border-radius: 8px;
            margin-top: 10px;
        }
        </style>
</head>
<body>
    <header>
        <h1>Documentação Api's</h1>
    </header>
    <main>
        <section>
            <p>Essa documentação de API's ira te ajudar a encontrar caminhos em HTTP para mais informações.</p>
        </section>

        <section>
            <article>
                <p><span class="boxe get">Get</span> localhost:3344/fornecedorcod - consulta de fornecedores ordenado por código.</p>
                    <p><strong>Sucesso (200):</strong></p>
                    <ul><img src="http://127.0.0.1:5500/documents/image/Fcod.png"></ul>
            </article>

            <article>
                <p><span class="boxe get">Get</span> localhost:3344/fornecedornome - consulta de fornecedores ordenado por nome.</p>
                    <p><strong>Sucesso (200):</strong></p>
                    <ul><img src="http://127.0.0.1:5500/documents/image/Fnome.png"></ul>
            </article>

            <article>
                <p><span class="boxe get">Get</span> localhost:3344/fornecedorByNome/:nome - Pesquisa de fornecedores por nome </p>
                    <p>Exemplo: localhost:3344/fornecedorByNome/Isaac</p>
                    <p><strong>Sucesso (200):</strong></p>
                    <ul><img src="http://127.0.0.1:5500/documents/image/ByNome.png"></ul>
            </article>

            <article>
                <p><span class="boxe post">Post</span> fornecedor - cadastro de fornecedores.</p>
            </article>

            <article>
                <p><span class="boxe put">Put</span> fornecedor/:codfor - atualiza os fornecedores.</p>
            </article>

            <article>
                <p><span class="boxe get">Get</span> localhost:3344/produtos - consulta de produtos.</p>
                    <p><strong>Sucesso (200):</strong></p>
                    <ul><img src="http://127.0.0.1:5500/documents/image/Prod.png"></ul>
            </article>
                    
            <article>
                <p><span class="boxe get">Get</span> localhost:3344/clientes - consulta de clientes.</p>
                    <p><strong>Sucesso (200):</strong></p>
                    <ul><img src="http://127.0.0.1:5500/documents/image/Cli.png"></ul>
            </article>
                        
            <article>
                <p><span class="boxe get">Get</span> localhost:3344/compras - consulta de compras.</p>
                    <p><strong>Sucesso (200):</strong></p>
                    <ul><img src="http://127.0.0.1:5500/documents/image/Comp.png"></ul>
            </article>

            <article>
                <p><span class="boxe post">Post</span> compras - cadastro de compras.</p>
            </article>
        </section>
    </main>
</body>
</html>`;
        return res.send(html);
    }
}