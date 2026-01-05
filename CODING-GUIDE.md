Start minikube

```
minikube start --driver=docker
```

Start tunnel for accessing the localhost

```
minikube tunnel
```

Get all deployments

```
kubectl get deployments
```

Apply the deployment

```
kubectl apply -f simpleapp-deployment.yaml
kubectl apply -f simpleapp-service.yaml
```

Show detail service to get url access

```
kubectl get svc
```

Set default namespace

```bash
kubectl config set-context --current --namespace=<namespace>
```

### Pod

Where we deploy the container inside

### NodePort

Worker Node (App1 (Container:8080) has IP (10.9.9.9)) -> has IP (10.100.5.8)

User want to access Container via IP, we must expose the IP of container to outside for able to access

- Solution 1: use NodePort (range 30000 - 32767)

  - User will access http://10.100.5.8:30198

- Solution 2: Use Loadbalancer

  - 