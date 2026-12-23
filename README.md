# Fusion

Fusion is a distributed microfrontend built with React, Vite, and Module Federation. 

A Host shell loads two independently built apps, Feed and Users, and provides centralized authentication and shared state.

## Architecture

```mermaid
flowchart LR
    Store["Shared Zustand state"]
    Host["Host app<br/>localhost:3000"]
    Feed["Feed app<br/>localhost:3001"]
    Users["Users app<br/>localhost:3002"]

    Store <-->|Owns and updates| Host
    Store <-->|Read state and call actions| Feed
    Store <-->|Read state and call actions| Users
    Host <-.->|Send and receive events| Feed
    Host <-.->|Send and receive events| Users
```

Host, Feed, and Users are built and hosted independently. The ports show their local origins.

### Load apps at runtime

Module Federation lets Host load each remote when its route is opened. Each app has its own build.

They are not bundled together at build time, so each app can be deployed independently.

### Share one copy of React

React and React DOM are configured as singletons so Host and both remotes use the same React runtime when rendered together.

### Keep auth and state in one place

Host owns the session and guards routes. The remotes read shared app state, the signed-in user’s email, and the access token from Zustand. Each remote sends its own authenticated requests.

### Communicate through events

Host and the remotes can publish and subscribe to browser events. In the current flow, Feed emits a `CustomEvent` and Host handles navigation.
