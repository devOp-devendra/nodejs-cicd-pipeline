pipeline {
    agent any

    stages {

        stage('Build') {
            steps {
                echo 'Building Node.js Application'
                sh 'docker build -t nodejs-cicd-app:v2 .'
            }
        }

        stage('Test') {
            steps {
                echo 'Running Application Tests'
                sh 'docker run --rm nodejs-cicd-app:v2 npm test'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying Application'

                sh '''
                docker stop nodejs-app || true
                docker rm nodejs-app || true

                docker run -d \
                --name nodejs-app \
                -p 3000:3000 \
                nodejs-cicd-app:v2
                '''
            }
        }
    }
}
