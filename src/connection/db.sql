USE devweb;

CREATE TABLE IF NOT EXISTS task (
	idTask VARCHAR(100) PRIMARY KEY NOT NULL,
	titulo VARCHAR(100) NOT NULL,
    descricao VARCHAR(300),
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP NOT NULL,
    data_delecao DATETIME,
    data_inicio DATETIME NOT NULL,
    idPrioridade VARCHAR(100),
    idCategoria VARCHAR(100),
    idStatus VARCHAR(100),
    FOREIGN KEY (idPrioridade) REFERENCES prioridade(idPrioridade),
    FOREIGN KEY (idCategoria) REFERENCES categoria(idCategoria),
    FOREIGN KEY (idStatus) REFERENCES `status`(idStatus)
);

CREATE TABLE IF NOT EXISTS prioridade (
	idPrioridade VARCHAR(100) PRIMARY KEY,
    valorPrioridade VARCHAR(100),
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    data_delecao DATETIME
);

CREATE TABLE IF NOT EXISTS `status` (
	idStatus VARCHAR(100) PRIMARY KEY,
    valorStatus VARCHAR(100),
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    data_delecao DATETIME
);

CREATE TABLE IF NOT EXISTS categoria (
	idCategoria VARCHAR(100) PRIMARY KEY,
    valorCategoria VARCHAR(100),
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    data_delecao DATETIME
);

INSERT INTO prioridade (idPrioridade, valorPrioridade) VALUES
(UUID(), 'Muito Baixa'),
(UUID(), 'Baixa'),
(UUID(), 'Média'),
(UUID(), 'Alta'),
(UUID(), 'Muito Alta');

INSERT INTO categoria (idCategoria, valorCategoria) VALUES
(UUID(), 'Indefinida'),
(UUID(), 'Trabalho'),
(UUID(), 'Estudos'),
(UUID(), 'Família'),
(UUID(), 'Lazer'),
(UUID(), 'Pessoal');

INSERT INTO `status` (idStatus, valorStatus) VALUES
(UUID(), 'Incompleto'),
(UUID(), 'Em andamento'),
(UUID(), 'Concluído');

SELECT * FROM prioridade;
SELECT * FROM categoria;
SELECT * FROM `status`;