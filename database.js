//Passo 1: Importar o motor do banco (sqlite3) e o tradutor (Open) 
const sqlite3 = require("sqlite3");

const { open } = require("sqlite");

// Passo 2: Criar uma funbção assíncrona para gerenciar o banco

const criarBanco = async () => {

    //Passo 3: Abriar (ou criar) o arquivo do banco de dados

    //O await  ( espere ) diz para o node esperar o bando abrir antes de continuar
    const db = await open({
        filename: "./database.db", //nome do arquivo que será criado
        driver: sqlite3.Database, // O motor que vai realizar as operações
    })

    //Passo 4: Criar a tabela de produtos

    await db.exec(`
        CREATE TABLE IF NOT EXISTS produtos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,        --RG único e automático
        nome TEXT,                                   --Texto para o nome   
        categoria TEXT,                              --Texto para a categoria
        quantidade INTEGER,                          --Números inteiros
        preco REAL                                   --Números deciamsi (centavos)
        )

        `)

   // console.log("Tabela criada com Sucesso")

    //Passo 5: Inserir dados na nossa tabela (Linhas) - C - Create - INSERT

    await db.exec(`
            INSERT INTO produtos (nome, categoria, quantidade, preco) VALUES  
            ('Smartphone Samsung G24', 'Eletrônicos', 50, 2500.00),            
            ('NoteBook Dell Inspiron', 'Informática', 15, 4200.50),
            ('Cadeira Gamer RGB', 'Móveis', 10, 1200.00)

            `);

   // console.log("Tabela Criada e estoque abastecido")

    //passo 6: Buscar todos os produtos (R- READ)

    const inventario = await db.all(`SELECT * FROM produtos`);
    //console.log(inventario)
   // console.table(inventario)

    //Passo 7: Buscando um produto específico

   const produtoEspecifico = await db.all(`SELECT preco FROM produtos WHERE id = 2 `)

  // console.log(produtoEspecifico)


   //Atualizar informações (U- Update)

   await db.run(`
    UPDATE produtos    -- Atualize a tabela de produtos
    SET preco = 4500.00  -- Defenindo que o  notebook vai ter 4500.00
    WHERE id =2 -- Sem o WHERE vai atualizar TODOS os Preços
    `)
    //console.log("Preço do notebook atualizado com sucesso")

    //Consultando novamente se a alteração realmente aconteceu

    const produtoAtualizado = await db.get(`SELECT * FROM produtos WHERE id =2`)
    //console.table(produtoAtualizado)

    //Atualizando múltiplos campos

    await db.run(`
        UPDATE produtos
        SET preco = 5100.23,
        quantidade = 30
        WHERE id = 2

        `);


        //Remover um produto (D - Deletar)

        await db.run(`
            DELETE FROM produtos
            WHERE id = 3
            `)

            await db.exec(`
                INSERT INTO produtos (nome, categoria, quantidade, preco) VALUES
                ("mouse", "Informática", 10, 40.00)
                `);

};

criarBanco();