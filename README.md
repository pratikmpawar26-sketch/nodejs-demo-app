# Node.js Demo App – GitHub Actions CI/CD

## Objective
This repository demonstrates a CI/CD pipeline that tests a Node.js application, builds a Docker image, and pushes the image to DockerHub.

## Tools
- GitHub
- GitHub Actions
- Node.js 22
- Docker
- DockerHub

## Pipeline
On every push to the `main` branch:
1. GitHub Actions checks out the repository.
2. It sets up Node.js and installs dependencies.
3. It runs the automated test suite.
4. If tests pass, it builds a Docker image.
5. It logs in to DockerHub using GitHub Actions secrets and pushes `latest` and commit-SHA tags.

## Repository structure
```text
.
├── .github/workflows/main.yml
├── tests/app.test.js
├── app.js
├── package.json
├── Dockerfile
├── .dockerignore
└── README.md
```

## GitHub Secrets required
In **Settings → Secrets and variables → Actions**, add:
- `DOCKERHUB_USERNAME`: your DockerHub username
- `DOCKERHUB_TOKEN`: a DockerHub access token (do not use your account password)

## Run locally
```bash
npm install
npm test
npm start
```
Open http://localhost:3000.

## Run with Docker
```bash
docker build -t nodejs-demo-app .
docker run --rm -p 3000:3000 nodejs-demo-app
```
Open http://localhost:3000.

## DockerHub image
After a successful GitHub Actions run, the image will be available at:
`https://hub.docker.com/r/YOUR_DOCKERHUB_USERNAME/nodejs-demo-app`

Replace `YOUR_DOCKERHUB_USERNAME` with your DockerHub username.
