# 🎯 Skill Tree - Bancos de Dados para RPG

Uma skill tree interativa e visualmente atrativa para RPGs focada em habilidades de bancos de dados. Desenvolvida com HTML, CSS e JavaScript puro, oferece uma experiência gamificada para aprender e progredir em conhecimentos de banco de dados.

## ✨ Características

### 🎮 Sistema de RPG Completo
- **Sistema de Níveis**: Progressão baseada em XP
- **Pontos de Habilidade**: Sistema de pontos para desbloquear skills
- **Tiers Progressivos**: 5 níveis de dificuldade crescente
- **Pré-requisitos**: Sistema de dependências entre habilidades
- **Persistência**: Salva o progresso no navegador

### 🗃️ Habilidades de Banco de Dados

#### Tier 1: Fundamentos
- **SQL Básico** (1 ponto) - SELECT, INSERT, UPDATE, DELETE
- **Tipos de Dados** (1 ponto) - INT, VARCHAR, DATE, BOOLEAN
- **Normalização** (2 pontos) - 1NF, 2NF, 3NF

#### Tier 2: Estruturas
- **Índices** (2 pontos) - Otimização de performance
- **Constraints** (2 pontos) - PRIMARY KEY, FOREIGN KEY, UNIQUE
- **Views** (3 pontos) - Simplificação de consultas

#### Tier 3: Avançado
- **Stored Procedures** (3 pontos) - Lógica de negócio
- **Triggers** (4 pontos) - Automação de ações
- **Transações** (3 pontos) - ACID, COMMIT, ROLLBACK

#### Tier 4: Especialização
- **Performance Tuning** (5 pontos) - Otimização avançada
- **Backup & Recovery** (4 pontos) - Estratégias de backup
- **Replicação** (5 pontos) - Sincronização entre bancos

#### Tier 5: Mestre
- **Arquiteto de Banco** (8 pontos) - Design de sistemas complexos
- **Data Warehouse** (7 pontos) - Repositórios analíticos
- **Guru de Banco de Dados** (10 pontos) - Mestre supremo

### 🎨 Interface Visual
- **Design Moderno**: Gradientes e sombras elegantes
- **Animações**: Efeitos de hover, partículas e transições
- **Responsivo**: Funciona em desktop e mobile
- **Tema Escuro**: Interface com tema cyberpunk/futurista
- **Ícones Emoji**: Representação visual de cada habilidade

## 🚀 Como Usar

### 1. Abrir a Aplicação
- Abra o arquivo `index.html` em qualquer navegador moderno
- A skill tree carregará automaticamente

### 2. Sistema de Jogo
- **Pontos Iniciais**: 5 pontos de habilidade
- **Ganhar XP**: Desbloqueie habilidades para ganhar experiência
- **Level Up**: A cada nível, ganhe +2 pontos de habilidade
- **Progressão**: XP necessário aumenta a cada nível

### 3. Desbloquear Habilidades
- **Clique** em uma habilidade para ver detalhes
- **Hover** para informações rápidas
- **Verde**: Habilidade disponível para desbloqueio
- **Vermelho**: Habilidade bloqueada (falta pré-requisitos)
- **Verde com ✨**: Habilidade já desbloqueada

### 4. Controles
- **🔄 Resetar Árvore**: Volta ao estado inicial
- **➕ Adicionar XP**: Adiciona 25 XP para testes
- **ℹ️ Informações**: Mostra estatísticas do jogo

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilos modernos com flexbox e grid
- **JavaScript ES6+**: Lógica de jogo orientada a objetos
- **LocalStorage**: Persistência de dados
- **Fontes Google**: Orbitron (títulos) e Exo 2 (texto)

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona em:
- **Desktop**: Layout horizontal otimizado
- **Tablet**: Adaptação para telas médias
- **Mobile**: Layout vertical com navegação otimizada

## 🎯 Objetivos Educacionais

### Para Desenvolvedores
- **Aprendizado Progressivo**: Conceitos organizados por complexidade
- **Visualização de Dependências**: Entende pré-requisitos entre skills
- **Gamificação**: Motivação através de progresso e conquistas

### Para Professores
- **Recurso Didático**: Ferramenta visual para aulas de BD
- **Avaliação de Conhecimento**: Tracking de progresso dos alunos
- **Engajamento**: Interface atrativa para estudantes

## 🔧 Personalização

### Adicionar Novas Habilidades
```javascript
// No arquivo script.js, adicione ao objeto skillData:
'new-skill': {
    name: 'Nova Habilidade',
    description: 'Descrição da habilidade',
    cost: 3,
    tier: 2,
    prerequisites: ['sql-basics'],
    benefits: ['+20% em algo', '+15% em outra coisa'],
    icon: '🚀'
}
```

### Modificar Cores e Estilos
- Edite as variáveis CSS no arquivo `styles.css`
- Personalize gradientes e paletas de cores
- Ajuste animações e transições

## 📊 Sistema de Pontuação

### XP por Habilidade
- **Custo 1**: +10 XP
- **Custo 2**: +20 XP
- **Custo 3**: +30 XP
- **Custo 4**: +40 XP
- **Custo 5+**: +50 XP

### Level Up
- **Nível 1→2**: 100 XP
- **Nível 2→3**: 150 XP
- **Nível 3→4**: 225 XP
- **E assim por diante...**

## 🎮 Dicas de Jogo

1. **Comece pelos Fundamentos**: Tier 1 não tem pré-requisitos
2. **Planeje sua Rota**: Algumas habilidades são pré-requisitos para outras
3. **Gerencie Pontos**: Não gaste todos os pontos de uma vez
4. **Complete Tiers**: Desbloqueie todas as habilidades de um tier para bônus
5. **Use o Botão de XP**: Para testar habilidades avançadas rapidamente

## 🔮 Futuras Melhorias

- [ ] **Sistema de Conquistas**: Badges e troféus
- [ ] **Multiplayer**: Comparação com outros jogadores
- [ ] **Exportar Progresso**: Compartilhar conquistas
- [ ] **Mais Habilidades**: Expansão para outras áreas de TI
- [ ] **Sistema de Missões**: Desafios específicos para ganhar XP

## 📄 Licença

Este projeto é de código aberto e pode ser usado livremente para fins educacionais e comerciais.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas funcionalidades
- Enviar pull requests
- Melhorar a documentação

---

**🎯 Divirta-se aprendendo bancos de dados de forma gamificada!**

*Desenvolvido com ❤️ para a comunidade de desenvolvedores*
