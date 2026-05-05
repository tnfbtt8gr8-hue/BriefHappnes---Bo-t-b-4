# Architecture

User → Workspace → Project / Case → Core question / need → Active assessment model → Collection plan → Incoming information → Evidence links → Assessment / warning → Brief / retask.

Team members can be humans or Bo(t)bs. Bo(t)bs occupy normal team slots and produce auditable suggestions or drafts according to their permission mode.

Core data structures are stored in localStorage in this MVP:

- workspaces[] with nested projects[]
- objects[] for CCIR/PIR/Indicator/SIR/NAI
- collection[] for requirements-to-evidence plan items
- incoming[] for incoming info items
- evidence[] for evidence-to-model and evidence-to-collection links
- assessments[]
- team[]
- bobSuggestions[]
- dashboard.cards[] for customizable dashboard state
- audit[]
- connectors[]
- llm settings
