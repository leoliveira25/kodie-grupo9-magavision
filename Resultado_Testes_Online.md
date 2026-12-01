\# MagaVision — Relatório de Qualidade e Privacidade



\*\*Data:\*\* 01/12/2026  

\*\*Projeto:\*\* MagaVision — Central de Trocas e Devoluções  

\*\*Grupo:\*\* Kodie — Grupo 9  

\*\*Ambiente:\*\* Supabase PostgreSQL  

\*\*Auditoria:\*\* QA-1796151684157  

\*\*Versão de referência:\*\* commit 9b86ca1 — develop



\## 1. Resultado geral



\- Grupos de testes executados: 11

\- Aprovados: 11

\- Reprovados: 0

\- Taxa de aprovação: 100%



\## 2. Testes automatizados de integração



| ID | Caso de teste | Resultado |

|---|---|---|

| INT01 | Bloqueio de acesso anônimo | Aprovado |

| INT02 | Autenticação das três identidades e seus perfis | Aprovado |

| INT03 | Cadastro e protocolos únicos | Aprovado |

| INT04 | Isolamento entre clientes | Aprovado |

| INT05 | Bloqueio de acesso indevido ao histórico e alteração de status | Aprovado |

| INT06 | Bloqueio de elevação de privilégios e manipulação de campos | Aprovado |

| INT07 | Restrições de integridade no banco | Aprovado |

| INT08 | Transições de status e histórico automático sem duplicação | Aprovado |

| INT09 | Proteção contra edição indevida do histórico | Aprovado |

| INT10 | Armazenamento privado de imagens | Aprovado |

| INT11 | Persistência após nova sessão | Aprovado |



\## 3. Problemas identificados e resolvidos



| Problema | Solução | Situação |

|---|---|---|

| Bloqueio do npm pelo PowerShell | Utilização de npm.cmd | Resolvido |

| Erro ENOENT | Correção do diretório de execução | Resolvido |

| Illegal invocation na função fetch | Correção do contexto da função | Resolvido |

| Conflito na porta 8000 | Utilização da porta 8001 | Resolvido |

| HTTP 400 na autenticação dos testes | Fornecimento das credenciais corretas durante a execução | Resolvido |



\## 4. Segurança e privacidade



\- Autenticação de clientes e atendentes.

\- Controle de acesso por perfil.

\- Políticas Row Level Security (RLS).

\- Isolamento de solicitações entre clientes.

\- Armazenamento privado de imagens.

\- Proteção do histórico de atendimento.

\- Validação de dados e restrições no PostgreSQL.

\- Utilização de dados fictícios.

\- Credenciais privadas mantidas fora do GitHub.



\## 5. Automação



O banco de dados registra automaticamente as alterações de status das solicitações, mantendo o histórico de atendimento.



\## 6. Conclusão



A implementação de referência integrada ao Supabase apresentou aprovação nos 11 grupos de testes automatizados online.



Os registros identificados por QA-1796151684157 foram mantidos para auditoria.



Os resultados correspondem aos cenários executados e não constituem certificação integral de segurança ou conformidade com a LGPD.



A validação final da interface, da acessibilidade e do endereço público permanece necessária. O código original desenvolvido pelo grupo foi preservado na branch develop.

