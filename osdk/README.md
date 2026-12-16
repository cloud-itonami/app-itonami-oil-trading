<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-oil-trading — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-trading-v1`
- **Display Name**: Itonami Oil Trading Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `oilTradingItonamiToRepositoryAnchor` -> `gov.RepositoryAnchor`, `oilTradingItonamiToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 0 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `TradeOrder` (PK: `entityId`) — A crude oil trade order submitted through the Itonami trading desk, tracking execution state and pricing.
- `CrudeOilPosition` (PK: `entityId`) — An open or closed position in crude oil futures or physical delivery contracts.
- `RefinerySchedule` (PK: `entityId`) — A refinery processing schedule defining throughput windows and product yield targets.
- `PipelineLogistics` (PK: `entityId`) — A pipeline segment record tracking crude oil movement between refineries and terminals.
- `SettlementRecord` (PK: `entityId`) — A financial settlement record reconciling trade orders against delivered volumes and pricing.
