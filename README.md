# Ghana Business Day API

![CI/CD](https://github.com/BettyOtchere/ghana-business-day-api/actions/workflows/ci-cd.yml/badge.svg)

A REST API that determines whether a given date is a business day in Ghana, accounting for weekends and public holidays, containerized with Docker and published automatically through a GitHub Actions CI/CD pipeline to GitHub Container Registry (GHCR).

## Why this exists
Businesses handling payment terms, delivery windows, or deadlines need to know whether a date is an actual working day, not just a weekday. This API answers that using real date logic rather than a static lookup table.

## Endpoints
| Endpoint | Description |
|---|---|
| GET /health | Service health check |
| GET /holidays?year=2026 | List of Ghana public holidays for that year |
| GET /is-business-day?date=2026-07-28 | Whether the date is a business day, and why |
| GET /next-business-day?date=2026-07-28 | The next business day after the given date |

## Holiday logic and its limitation
Fixed-date holidays are hardcoded. Good Friday and Easter Monday are calculated with the Anonymous Gregorian Easter algorithm. Farmers' Day is calculated as the first Friday of December. Eid al-Fitr and Eid al-Adha are intentionally excluded, they follow the Islamic lunar calendar and are confirmed close to the date each year, so they cannot be reliably precomputed.

## Run it with Docker
```
docker pull ghcr.io/bettyotchere/ghana-business-day-api:latest
docker run -p 3000:3000 ghcr.io/bettyotchere/ghana-business-day-api:latest
```

## Run it locally without Docker
```
npm install
npm start
```

## Run the tests
```
npm test
```

## CI/CD pipeline
Every push and pull request against main triggers automated tests. On a successful push to main, the pipeline builds a multi-stage Docker image, scans it for known vulnerabilities with Trivy, and publishes it to GitHub Container Registry, tagged with both the commit SHA and latest.

## Screenshots

### Holiday lookup
![Holidays endpoint response](screenshots/holidays-response.png)

### Business day check
![Business day endpoint response](screenshots/businessDay-response.png)

### Running locally in Docker
![Container running in Docker Desktop](screenshots/docker-desktop-running.png)

### CI/CD pipeline passing
![Pipeline passing](screenshots/pipeline-success.png)

### Published image verified pullable
![Docker pull verified](screenshots/docker-pull-verified.png)

## Design decisions
- Multi-stage Dockerfile: the final image contains no devDependencies and no build tools, only what's needed to run the app.
- The container runs as a non-root user.
- The registry image name is lowercased explicitly in the pipeline, since Docker registries require lowercase paths even when a GitHub username or repository name contains uppercase letters.

## Future improvements
- Add rate limiting
- Add an OpenAPI/Swagger spec
- Deploy the published image to a small cloud runtime (e.g. AWS App Runner or ECS)