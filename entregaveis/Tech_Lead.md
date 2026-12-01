# Tech Lead — decisões técnicas e publicação

Original: React/TypeScript + TanStack Start + Vite + Tailwind; Lovable gere a integração. localStorage mantém dados e imagens no mesmo navegador. A arquitetura original é demonstrativa, não centralizada. As dependências, scripts e configuração de Vitest foram fornecidos; `src/` não foi anexada. O `AGENTS.md` orienta não reescrever histórico, não editar migrações gerenciadas ou arquivos gerados e não colocar chaves no código.

Branches: main documentação, develop implementação, qa-privacy testes. Use commits pequenos e PRs, sem force-push. Preserve o branch conectado ao Lovable. Publicar original pelo Lovable após testar. Caso use hospedagem alternativa, conferir target SSR/Nitro e requisitos do provedor antes de configurar. Registrar URL, commit e data.

Referência independente: Python + SQLite, API HTTP, interface HTML/CSS/JS; cadastro, consulta, sessão SAC, alteração e evento de histórico transacional. Não mistura com código original. Teste integrado local realizado; browser e deploy não validados. Não usar dados reais. Melhorias: autorização granular, rate limiting, políticas de retenção, proteção CSRF adicional e infraestrutura de produção.
