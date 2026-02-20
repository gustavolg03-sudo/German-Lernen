# 🇩🇪 Deutsch Lernen - Aplicativo de Estudo de Alemão

Aplicativo web completo para aprendizado acelerado de alemão, focado no alemão real falado no dia a dia na Alemanha atual, do nível básico ao avançado (A1–C1).

## 🎯 Características Principais

### Aprendizado Estruturado
- **Níveis CEFR**: A1, A2, B1, B2, C1
- **🇧🇷 PT-DE / Para brasileiros**: lições extras inspiradas em *Ensinar alemão no Brasil: percursos e procedimentos* (UFPR, 2020): cognatos, falsos cognatos, gramática comparada e cultura (ex.: Wohngemeinschaft). Acesse pelo seletor de nível ou pela seção "Para aprendizes brasileiros" no painel.
- **10+ lições por nível** com vocabulário extenso, frases, gramática e exercícios
- **Centenas de palavras** organizadas por tema
- **Progresso rastreado** com sistema de XP e estatísticas

### Exercícios Interativos
- Múltipla escolha
- Tradução PT → DE e DE → PT
- Completar frase
- Ordenar palavras
- Flashcards para vocabulário

### Recursos Avançados
- 🎤 **Reconhecimento de Voz**: Pratique pronúncia usando Web Speech API
- 💬 **Conversação Real**: Simule conversas estilo WhatsApp com personagens alemães
- 🤖 **Correção Inteligente**: Sistema que analisa e corrige suas frases em alemão
- 📖 **Mini Histórias**: Histórias interativas por nível com perguntas de compreensão
- ⚡ **Modo Sobrevivência**: Jogo rápido de vocabulário com tempo limitado (40+ palavras)
- 🔁 **Repetição Espaçada**: Sistema SM-2 para revisão eficiente

### Sistema de Progresso
- Barra de progresso por nível
- Sistema de XP e metas diárias
- Streak diário
- Estatísticas detalhadas
- Identificação de pontos fracos

## 🚀 Como Usar

### ⚠️ IMPORTANTE: Precisa de Servidor HTTP!

Este aplicativo usa módulos ES6 e **não funciona** abrindo diretamente o arquivo HTML. Você precisa usar um servidor HTTP.

### Instalação Local

1. **Abra um terminal na pasta do projeto**

2. **Inicie um servidor HTTP:**

   **Opção 1 - Python (Recomendado):**
   ```bash
   python -m http.server 8000
   ```
   Depois acesse: `http://localhost:8000`

   **Opção 2 - Node.js:**
   ```bash
   npx http-server
   ```
   Depois acesse: `http://localhost:8080`

   **Opção 3 - PHP:**
   ```bash
   php -S localhost:8000
   ```
   Depois acesse: `http://localhost:8000`

3. **Abra no navegador**
   - Chrome ou Edge recomendado (melhor suporte para reconhecimento de voz)
   - Acesse o endereço mostrado acima

### Requisitos do Navegador

- Navegador moderno (Chrome, Firefox, Edge, Safari)
- JavaScript habilitado
- Para reconhecimento de voz: Chrome ou Edge (recomendado)
- Conexão com internet não é necessária após carregar (funciona offline)

## 📁 Estrutura do Projeto

```
deutsch-lernen/
├── index.html              # Página principal
├── style.css               # Estilos e tema claro/escuro
├── app.js                  # Lógica principal da aplicação
├── README.md               # Este arquivo
├── INSTRUCOES.md           # Instruções rápidas
├── modules/                # Módulos JavaScript
│   ├── storage.js          # Gerenciador de localStorage
│   ├── progress.js         # Sistema de progresso e XP
│   ├── exercises.js        # Gerenciador de exercícios
│   ├── voice.js            # Reconhecimento de voz
│   ├── conversation.js    # Simulação de conversação
│   ├── corrector.js        # Correção de frases
│   ├── stories.js          # Histórias interativas
│   ├── survival.js         # Modo sobrevivência
│   ├── spaced-repetition.js # Repetição espaçada
│   ├── theme.js            # Gerenciador de tema
│   └── lessons-loader.js   # Carregador de lições
├── data/                   # Dados das lições (JSON)
│   ├── lessons-A1.json     # 10 lições A1 (200+ palavras)
│   ├── lessons-A2.json     # 8 lições A2 (150+ palavras)
│   ├── lessons-B1.json     # 5 lições B1 (100+ palavras)
│   ├── lessons-B2.json     # 3 lições B2 (50+ palavras)
│   └── lessons-C1.json     # 2 lições C1 (30+ palavras)
│   └── lessons-brasil.json # Lições PT-DE (cognatos, falsos cognatos, gramática, WG)
├── audio/                  # Arquivos de áudio (opcional)
├── stories/                # Histórias adicionais (opcional)
└── assets/                 # Imagens e outros recursos
```

## 🎓 Como Estudar

### 1. Dashboard
- Veja seu progresso geral
- Acompanhe estatísticas e streak
- Acesse ações rápidas

### 2. Lições
- Selecione um nível (A1-C1)
- Escolha uma lição (10 lições A1, 8 A2, etc.)
- Complete exercícios interativos
- Ganhe XP ao completar

### 3. Revisão Espaçada
- Revise vocabulário e frases aprendidas
- Use flashcards interativos
- Sistema adapta intervalo de revisão baseado no desempenho

### 4. Conversação
- Escolha um cenário (amigo, colega, atendimento, encontro, **WG – procurar quarto**)
- Converse com personagens alemães
- Receba feedback imediato sobre suas respostas
- Use dicas quando necessário

### 5. Histórias Interativas
- Leia histórias por nível
- Responda perguntas de compreensão
- Aprenda vocabulário em contexto

### 6. Modo Sobrevivência
- Jogo rápido de vocabulário
- Tempo limitado para responder
- 40+ palavras diferentes
- Aumente a dificuldade progressivamente
- Tente bater seu recorde!

## ⚙️ Configurações

### Tema
- Clique no botão 🌙/☀️ para alternar entre tema claro e escuro
- Preferência é salva automaticamente

### Modo Imersão
- Ative para ver a interface apenas em alemão (em desenvolvimento)

### Exportar/Importar Dados
- Exporte seu progresso para backup
- Importe dados de outro dispositivo
- Resetar dados (cuidado: ação irreversível)

## 📊 Conteúdo Disponível

Cada nível carrega o arquivo principal (`lessons-X.json`) **e** o arquivo de extensão (`lessons-X-extras.json`), somando **200+ exercícios** e **centenas de palavras** por nível.

### Nível A1
- **Arquivo principal:** 10 lições (Saudações, Números, Família, Cores, Comida, Verbos, Lugares, Tempo, Roupas, etc.)
- **Extras:** 17 lições (Corpo, Animais, Casa, Escola, Profissões + Adjetivos, Lugares na cidade, Objetos, Verbos de movimento, Perguntas, Comida expandida, Roupas, Tempo/Frequência, Emoções, Preposições, Conectivos, Frases úteis, Países, Escola, Profissões)
- **Total: 450+ palavras e 230+ exercícios**

### Nível A2
- **Principal:** 8 lições (Compras, Restaurante, Transporte, Médico, Trabalho, Hobbies, Casa, Clima)
- **Extras:** 15 lições (Compras/Preços, Restaurante, Transporte, Saúde, Trabalho, Hobbies, Casa, Clima, Burocracia, Comunicação, Descrições, Convites, Verbos A2, Lugares, Sentimentos)
- **Total: 300+ palavras e 220+ exercícios**

### Nível B1
- **Principal:** 5 lições
- **Extras:** 15 lições (Trabalho avançado, Expressões idiomáticas, Tecnologia, Viagens, Saúde, Educação, Política, Cultura, Economia, Conectivos, Verbos com preposição, Substantivos abstratos, Adjetivos, Fraseologia, Mais expressões)
- **Total: 200+ palavras e 220+ exercícios**

### Nível B2
- **Principal:** 3 lições
- **Extras:** 15 lições (Expressões coloquiais, Negócios, Argumentação, Acadêmico, Política, Literatura, Ciência, Direito, Conectivos, Substantivos, Adjetivos, Fraseologia formal, Conectivos avançados, Abstrações, Conclusões)
- **Total: 130+ palavras e 210+ exercícios**

### Nível C1
- **Principal:** 2 lições
- **Extras:** 15 lições (Conectivos acadêmicos, Estruturas formais, Substantivos/Verbos/Adjetivos acadêmicos, Fraseologia, Abstrações, Crítica, Wissenschaft, Argumentação, Nuances, Texto acadêmico, Conclusões)
- **Total: 90+ palavras e 210+ exercícios**

### Resumo geral
- **Mais de 1.000 exercícios** no total (200+ por nível)
- **Mais de 1.100 palavras e frases** de vocabulário
- **77 lições** no total (27 principal + 50 em arquivos extras)

## 🔧 Personalização

### Adicionar Novas Lições

1. Edite ou crie arquivos JSON em `data/`:
   ```json
   {
     "title": "Título da Lição",
     "description": "Descrição",
     "type": "vocabulary",
     "content": {
       "vocabulary": [...],
       "phrases": [...],
       "grammar": {...}
     },
     "exercises": [...]
   }
   ```

2. Recarregue a página

### Adicionar Áudio

1. Coloque arquivos de áudio em `audio/`
2. Referencie no JSON: `"audio": "audio/palavra.mp3"`

## 🧠 Sistema de Repetição Espaçada

O aplicativo usa o algoritmo SM-2 para otimizar revisões:
- Itens difíceis aparecem com mais frequência
- Itens dominados têm intervalo maior
- Ajuste automático baseado no desempenho

## 📊 Estatísticas

Acompanhe:
- Palavras aprendidas
- Tempo de estudo
- Taxa de acerto
- XP total
- Progresso por nível
- Pontos fracos identificados
- Histórico de estudo (últimos 30 dias)

## 🌐 Compatibilidade

- ✅ Chrome/Edge (recomendado para reconhecimento de voz)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ⚠️ Reconhecimento de voz funciona melhor no Chrome/Edge

## 🔒 Privacidade

- Todos os dados são armazenados localmente no navegador
- Nenhum dado é enviado para servidores externos
- Exporte seus dados quando quiser
- Funciona completamente offline após carregar

## 🚧 Funcionalidades Futuras

- [ ] Integração com API de IA para correção avançada
- [ ] Mais histórias interativas
- [ ] Sistema de conquistas
- [ ] Modo multiplayer/competição
- [ ] Aplicativo mobile (PWA)
- [ ] Sincronização entre dispositivos
- [ ] Mais exercícios de listening
- [ ] Pronúncia com feedback visual

## 📝 Notas Técnicas

- **Sem frameworks**: Apenas HTML, CSS e JavaScript puro
- **Modular**: Código organizado em módulos ES6
- **Escalável**: Fácil adicionar novos recursos
- **Offline-first**: Funciona sem internet após carregar
- **Responsivo**: Funciona em desktop e mobile

## 🐛 Problemas Conhecidos e Soluções

### "Módulos ES6 requerem servidor HTTP"
- ✅ **Solução**: Use um servidor HTTP (veja seção "Como Usar")

### Reconhecimento de voz não funciona
- ✅ Use Chrome ou Edge
- ✅ Permita acesso ao microfone quando solicitado

### Erro ao carregar lições
- ✅ Verifique se os arquivos JSON estão na pasta `/data`
- ✅ Verifique o console do navegador (F12)

## 🎯 Dicas de Estudo

1. **Consistência**: Estude um pouco todos os dias
2. **Revisão**: Use o sistema de revisão espaçada regularmente
3. **Prática**: Use o modo conversação para praticar frases reais
4. **Contexto**: Leia as histórias para aprender vocabulário em contexto
5. **Velocidade**: Use o modo sobrevivência para aumentar velocidade de reconhecimento

## 📞 Suporte

Para problemas ou dúvidas:
1. Verifique se está usando um navegador compatível
2. Verifique se está usando um servidor HTTP (não file://)
3. Limpe o cache do navegador
4. Verifique o console do navegador (F12) para erros

## 📚 Referência pedagógica

A abordagem para **aprendizes brasileiros** (cognatos, falsos cognatos, gramática comparada PT-DE e contexto cultural, como Wohngemeinschaft) foi inspirada no livro **Portinho-Nauiack, C.; Bohunovsky, R.; Wruck, V. (Orgs.). *Ensinar alemão no Brasil: percursos e procedimentos*. Curitiba: Ed. UFPR, 2020.**

---

**Bom aprendizado! Viel Erfolg beim Lernen! 🇩🇪**
