# Project Architecture Rules

- Mount local prayer-alert scheduling only inside authenticated views; the home prayer-times widget supplies its already-fetched times to avoid duplicate location and timing requests.