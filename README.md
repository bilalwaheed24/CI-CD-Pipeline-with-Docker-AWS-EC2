# CI/CD Pipeline Demo with Docker & AWS EC2

This project demonstrates a complete CI/CD pipeline using GitHub Actions, Docker, and AWS EC2.

## Project Structure

- `index.js`: A simple Node.js/Express application.
- `Dockerfile`: Configuration for containerizing the application.
- `.github/workflows/deploy.yml`: The CI/CD pipeline definition.

## Architecture

```mermaid
graph LR
    User[Developer] -- Push Code --> GitHub[GitHub Repo]
    GitHub -- Trigger --> Actions[GitHub Actions]
    subgraph CI_CD_Pipeline
        Actions -- 1. Test --> Test[Run Tests]
        Test -- 2. Build --> Build[Build Image]
        Build -- 3. Push --> DockerHub[Docker Hub]
        DockerHub -- Pull Image --> EC2[AWS EC2]
    end
    EC2 -- Deploy --> Container[App Container]
    Browser[User Browser] -- Access --> EC2
```


## Setup Instructions

### 1. Push to GitHub
Push this code to a new GitHub repository.

### 2. Configure GitHub Secrets
To enable the pipeline to build and deploy, you must add the following **Actions Secrets** to your GitHub repository (Settings > Secrets and variables > Actions):

| Secret Name | Description | Example Value |
|-------------|-------------|---------------|
| `DOCKER_USERNAME` | Your Docker Hub username | `johndoe` |
| `DOCKER_PASSWORD` | Your Docker Hub password or Access Token | `dckr_pat_...` |
| `EC2_HOST` | Public IP or DNS of your EC2 instance | `54.144.87.176` |
| `EC2_USER` | SSH Username for EC2 | `ubuntu` |
| `EC2_SSH_KEY` | Content of your SSH private key (`.pem` file) | `-----BEGIN RSA PRIVATE KEY----- ...` |

### 3. Trigger Deployment
Simply push a change to the `main` branch. The pipeline will:
1. **Test**: Run `npm test`.
2. **Build**: Build the Docker image and push it to Docker Hub.
3. **Deploy**: SSH into your EC2 instance, pull the new image, and restart the container.

## Manual Verification
After deployment, you can access your app at:
`http://54.144.87.176:80`
(Ensure your EC2 Security Group allows inbound traffic on port 80).
