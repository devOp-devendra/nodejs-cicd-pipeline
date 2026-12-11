# Node.js CI/CD Pipeline using GitHub Actions and Docker

## 1. Project Overview

This project demonstrates an automated CI/CD pipeline for a Node.js application using GitHub Actions and Docker.

Whenever code is pushed to the main branch, GitHub Actions automatically runs tests, builds a Docker image, and pushes the image to DockerHub.

## 2. Technologies Used

- Git and GitHub
- GitHub Actions
- Node.js 22
- Docker
- DockerHub
- Linux (RHEL 9)

## 3. Project Structure

```text
nodejs-cicd-pipeline/
│
├── .github/
│   └── workflows/
│       └── main.yml
│
├── test/
│   └── app.test.js
│
├── app.js
├── package.json
├── Dockerfile
└── README.md
```

## 4. CI/CD Pipeline Workflow

The pipeline contains two jobs:

### Build Job
- Checkout source code.
- Setup Node.js environment.
- Install dependencies.
- Run automated tests.
- Build Docker image.

### Deployment Job
- Runs after successful completion of the build job.
- Login to DockerHub using GitHub Secrets.
- Push Docker image to DockerHub.
- Publish latest and commit-specific image tags.

## 5. Pipeline Trigger

The workflow is triggered when:
- Code is pushed to the main branch.
- A pull request is created for the main branch.

DockerHub deployment runs only for pushes to the main branch.

## 6. DockerHub Image

DockerHub Repository:

`devsainidock/nodejs-cicd-app`

Image Tags:
- latest
- GitHub commit SHA

## 7. GitHub Secrets

The following repository secrets are configured:

- DOCKERHUB_USERNAME
- DOCKERHUB_TOKEN

These secrets securely authenticate GitHub Actions with DockerHub.

## 8. Run Application Locally

Install dependencies:

```bash
npm install
```

Run application:

```bash
npm start
```

Open:

`http://localhost:3000`

Run automated tests:

```bash
npm test
```

## 9. Build and Run Docker Container

Build image:

```bash
docker build -t nodejs-cicd-app .
```

Run container:

```bash
docker run -d -p 3001:3000 --name nodejs-app nodejs-cicd-app
```

Test application:

```bash
curl http://localhost:3001
```

## 10. Expected Application Output

```text
Hello! My Node.js CI/CD Pipeline is Working!
```

## 11. Project Outcome

Successfully implemented an automated CI/CD pipeline using GitHub Actions.

- Automated application testing.
- Docker image building.
- Automated DockerHub authentication.
- Docker image publishing.
- Separate build and deployment jobs.

## 12. Author

Devendra Saini

GitHub: https://github.com/devOp-devendra

Project Repository: https://github.com/devOp-devendra/nodejs-cicd-pipeline
Webhook Testing - First Automatic Build
