## CLI

```bash
kubectl api-resources
```

Start minikube

```bash
minikube start --driver=docker
```

Start tunnel for accessing the localhost

```bash
minikube tunnel
```

Get all deployments

```bash
kubectl get deployments
```

Apply the deployment

```bash
kubectl apply -f simpleapp-deployment.yaml
kubectl apply -f simpleapp-service.yaml
```

Show detail service to get url access

```bash
kubectl get svc
```

Set default namespace

```bash
# bash to set default
kubectl config set-context --current --namespace=<namespace>

# verify
kubectl config view --minify | grep namespace:
```

### Pod

Where we deploy the container inside

> Pod -(deploy)-> Replica -(expose)-> Service

```bash
kubectl run <pod_name> --image=<image_name>:<tag> --port=<port> --l="<label-config>"

# example
kubectl run pod1 --image=phidinh/next-client:v1 --port=8080 -l="app=app1,env=demo"
```

### NodePort

Worker Node (App1 (Container:8080) has IP (10.9.9.9)) -> has IP (10.100.5.8)

User want to access Container via IP, we must expose the IP of container to outside for able to access

- Solution 1: use NodePort (range 30000 - 32767)

  - User will access http://10.100.5.8:30198

- Solution 2: Use Loadbalancer

### Logs for kubectl

```bash
kubectl logs pods <app_name> -f #-f for continuously
```

Check exec

```bash
# interactive-mode
kubectl exec -it <app_name> -- <command>

# example
kubectl exec -it app1 -- sh
```

### Imperative and Declarative

Imperative - the way we declare k8s by using directly cli instead of create an explicit file yaml

```bash
# example
kubectl run app2 --image=phidinh/next-client:latest
```

- Props: faster, convenience, suitable for testing

- Cons: not suitable for professional job

Declarative - explicit declaration to a file

### ReplicaSet

Maintain a stable set of replica at anytime, when a pod is running, and we declarative others pods with the same, k8s will generate based on the app name, with the total replicas (including the running pod)

```bash
# check replica set in system
kubectl get rs/t.app/replicasets.apps

# expose replicas to pod
kubectl expose replicasets.apps <replica-name> --name=<service_name> --type=NodePort --port=8080

# edit rs
kubectl edit rs <replica-set-name>
```

### Deployment

Help us to manage Pod, there are two way to create: imperative and declarative

```bash
kubectl create deploy app1-deploy --image vietaws/eks:v1 --port 8080 deployment.apps/app1-deploy --replica-set=3 created

# edit deployment
kubectl edit deployments.apps <deploy_name>
```

### Scale

Changing the Pod's replica

```bash
kubectl scale --replicas=<amount> deployments.apps <deployment_name>

# example
kubectl scale --replicas=2 deployments.apps app-name
```

Set Image for deployment

```bash
# container_name refer to `kubectl describe pods <pods_running from rs>`
kubectl set image deployments.apps <deployment_name> <container_name>=<image>:<tag>

# example
kubectl set image deployments.apps app1-deployment simple-app1=vietaws/eks:app1
```

### Rollout deployment

Rollout to another version

```bash
# list rollout
kubectl rollout history deployment <deployment_name>

# rollout
kubectl rollout status deployment <deploy_name>
```

### Rollback deployment

Rollback to the previous version

```bash
kubectl rollout history --help

# rollback to special version
kubectl rollout history deployment <deploy_name> --revision=<number>

# rollback 1
kubectl rollout undo --help
```

### Pause and Resume deployment

Help to pause for rollout process, when everything done then will be resume to process rollout new image/deployment

```bash
# See help command
kubectl set resources --help

# Pause
kubectl rollout pause/resume deployments <app_name>

# annotate
kubectl annotate deployments/app1-deploy kubernetes.io/change-cause="image update due to something"
```

### Cluster IP / NodePort / LoadBalancer / ExternalName

CLusterIP - default (private)

NodePort - public

- Expose to a port range : 30000 - 32767

LoadBalancer - public

ExternalName
