# Pitch de 5 minutos — roteiro de apresentação

Proposta para cinco papéis; se a equipe tiver três ou quatro integrantes, acumular falas. Substituir papéis pelos nomes reais. Apresentação refere-se ao MVP original Lovable. Não anunciar a versão de referência como se fosse o original. Se o grupo mudar de versão, atualizar slides, fala e links.

| Tempo | Slide | Responsável proposto |
|---|---|---|
| 0:00–0:35 | 1 — Abertura | PO |
| 0:35–1:15 | 2 — Problema e personas | PO |
| 1:15–1:55 | 3 — Fluxo da solução | UX/UI |
| 1:55–2:35 | 4 — Tecnologia | AI Builder e Tech Lead |
| 2:35–3:20 | 5 — Qualidade e privacidade | QA |
| 3:20–5:00 | 6 — Demo e fechamento | Tech Lead e PO |

## Falas prontas
**Slide 1 / PO (35 s):** Boa noite! Nós apresentamos o MagaVision, uma central de trocas e devoluções que nasceu para simplificar o pós-venda. Nosso objetivo é organizar as solicitações em um só lugar e aproximar o cliente da equipe de atendimento. Desenvolvemos um protótipo com apoio da inteligência artificial e buscamos demonstrar uma experiência mais clara, desde a abertura de um pedido de troca até o acompanhamento de sua resolução.

**Slide 2 / PO (40 s):** Quando o cliente precisa trocar ou devolver um produto, ele pode enfrentar falta de informação sobre o andamento. Para o SAC, acompanhar solicitações dispersas pode gerar retrabalho e dificultar a organização. Nosso público são esses dois perfis: a pessoa que deseja resolver seu problema e o atendente que precisa gerenciar o atendimento. A proposta é oferecer transparência, centralização e controle. Esses benefícios são expectativas do projeto, ainda não medidos em uso real.

**Slide 3 / UX/UI (40 s):** Pensamos em duas experiências complementares. O cliente abre a solicitação, informa os dados necessários e recebe um protocolo. Depois, consulta a situação do pedido. O atendente possui um painel com indicadores, busca, filtros e gestão de status. A jornada foi organizada para reduzir etapas desnecessárias e facilitar a leitura. O protótipo permite anexar imagens e usa dados de demonstração; vamos mostrar o fluxo principal em seguida.

**Slide 4 / AI Builder (20 s):** Utilizamos Lovable como apoio à construção do protótipo, com React e TypeScript. A IA acelera o desenvolvimento, mas as sugestões precisam ser revisadas e testadas. A próxima evolução é integrar dados e automações reais.

**Slide 4 / Tech Lead (20 s):** No GitHub, separamos documentação na main, desenvolvimento na develop e testes na qa-privacy. Hoje o original persiste no navegador; notificações e sugestões de resposta são simuladas. Temos como prioridade a evolução para banco no servidor e controle seguro de acesso.

**Slide 5 / QA (45 s):** Na qualidade e privacidade, preparamos dez cenários de testes manuais. Os registros confirmam CT01, acesso inicial, e CT02, tela do atendente, como aprovados. CT03 está em andamento e os demais ainda precisam de registro. Identificamos credenciais demonstrativas visíveis, o que não é aceitável para produção. Por isso usamos dados fictícios, não prometemos segurança de produção ou conformidade LGPD e documentamos as melhorias necessárias. Nossa contribuição é transformar testes em evidências, sem declarar aprovação antes da execução.

**Slide 6 / Tech Lead (80 s, com ações):** (0–15 s) Aqui está a central do cliente. Vamos abrir uma nova solicitação fictícia de troca. (15–35 s) Preenchemos os dados e geramos o protocolo. (35–55 s) No painel do SAC, localizamos a solicitação e alteramos o status. (55–80 s) Voltamos à consulta do cliente no mesmo navegador, informamos o protocolo e o contato fictício e verificamos se o novo status aparece. [Se falhar: mostrar vídeo real previamente gravado; se indisponível, explicar que o fluxo não foi validado e mostrar as evidências parciais.]

**Slide 6 / PO (20 s):** O MagaVision propõe um pós-venda mais organizado e transparente. Nosso próximo passo é consolidar os testes, a persistência segura e as automações reais. Agradecemos a atenção e estamos à disposição para explicar nossas decisões e responder às perguntas da banca.

## As seis etapas de preparação
1. Revisar slides e roteiro: deck de seis páginas pronto; conferir se cada afirmação corresponde à versão apresentada.
2. Dividir falas e tempos: mapear nomes reais aos papéis; usar cronômetro e ensaiar transições.
3. Testar deploy e fluxo: acessar URL pública em janela anônima, executar CT01–CT15, repetir após recarregar e em celular; guardar protocolo fictício e capturas, sem expor segredos.
4. Ensaiar a apresentação: fazer duas rodadas cronometradas, uma com demo e outra simulando falha; registrar duração e desvios abaixo.
5. Testar vídeo de plano B: gravar fluxo real de até 60 s, exportar MP4, reproduzir no computador da apresentação sem internet. A prévia inclusa mostra somente evidências antigas, não substitui essa gravação.
6. Registrar pendências: preencher responsáveis reais, prazo e evidência no arquivo de pendências.

| Rodada | Duração real | Demo | Falhas / ajuste | Responsável |
|---|---|---|---|---|
| 1 | A preencher | Ao vivo | A preencher | Squad |
| 2 | A preencher | Plano B | A preencher | Squad |

## Perguntas prováveis da banca (3 min)
- **Qual problema?** Centralizar pós-venda e acompanhar solicitações sem depender de contatos dispersos; impacto ainda não medido.
- **Qual a função da IA?** Lovable apoiou a construção; as sugestões de respostas do original são simuladas.
- **Onde os dados ficam?** No original, localStorage e mesmo navegador. Não é banco centralizado; a versão independente usa SQLite, mas não integra o Lovable.
- **Qual automação?** No original, simulações; não há evidência de integração real. Na referência opcional, mudança de status registra evento automaticamente em SQLite.
- **E a LGPD?** Usamos apenas dados fictícios; autenticação demonstrativa e armazenamento local exigem evolução. Não há certificação de conformidade.
- **O que foi testado?** CT01/02 originais aprovados, CT03 em andamento, demais pendentes. API da referência passou em teste separado, que não comprova o original.
- **Como evoluir?** Banco e autenticação no servidor, trilha de alterações, validações, notificações reais, acessibilidade e publicação validada.
