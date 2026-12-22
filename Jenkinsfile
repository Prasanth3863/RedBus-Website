
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                git branch: 'main',
                url: 'https://github.com/Prasanth3863/RedBus-Website.git'
            }
        }

stage('Environment') {
    steps {
        sh '''
        echo "===== ENVIRONMENT CHECK ====="

        echo "Checking Docker Version:"
        docker --version

        echo "Checking Docker Service:"
        docker info

        echo "Checking Host Port 8081:"

        if ss -ltn | grep -q ':8081 '; then
            echo "Port 8081 is already in use"
        else
            echo "Port 8081 is available"
        fi

        echo "Environment Check Completed"
        '''
    }
}

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t redbus-image .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                docker stop redbus-container || true
                docker rm redbus-container || true

                docker run -d \
                --name redbus-container \
                -p 8081:80 \
                redbus-image
                '''
            }
        }

        stage('Verify Website') {
            steps {
                sh '''
                sleep 5
                curl -f http://localhost:8081
                '''
            }
        }
    }

    post {
        success {
            echo 'RedBus Website Deployed Successfully!'
        }

        failure {
            echo 'Pipeline Failed!'
        }
    }
}
