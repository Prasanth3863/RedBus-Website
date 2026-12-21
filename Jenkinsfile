
pipeline {
    agent any

    environment {
        IMAGE_NAME = 'redbus-app'
        CONTAINER_NAME = 'redbus-container'
        HOST_PORT = '80'
        CONTAINER_PORT = '80'
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Downloading source code from GitHub'

                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building RedBus Docker image'

                sh '''
                    docker build -t ${IMAGE_NAME}:latest .
                '''
            }
        }

        stage('Deploy Container') {
            steps {
                echo 'Deploying RedBus application'

                sh '''
                    docker rm -f ${CONTAINER_NAME} || true

                    docker run -d \
                    --name ${CONTAINER_NAME} \
                    --restart unless-stopped \
                    -p ${HOST_PORT}:${CONTAINER_PORT} \
                    ${IMAGE_NAME}:latest
                '''
            }
        }

        stage('Verify Website') {
            steps {
                echo 'Checking website availability'

                sh '''
                    sleep 5
                    curl --fail http://localhost:${HOST_PORT}
                '''
            }
        }
    }

    post {
        success {
            echo 'RedBus application deployed successfully!'
        }

        failure {
            echo 'RedBus deployment failed. Check Jenkins console output.'
        }
    }
}
