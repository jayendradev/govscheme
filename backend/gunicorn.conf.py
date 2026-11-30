import os


def _env_int(name: str, default: int) -> int:
    try:
        return int((os.environ.get(name) or "").strip() or default)
    except (TypeError, ValueError):
        return default


worker_class = "gthread"
workers = max(1, _env_int("WEB_CONCURRENCY", 1))
threads = _env_int("GUNICORN_THREADS", 4)
timeout = _env_int("GUNICORN_TIMEOUT", 60)
graceful_timeout = _env_int("GUNICORN_GRACEFUL_TIMEOUT", 30)
keepalive = _env_int("GUNICORN_KEEPALIVE", 10)
max_requests = _env_int("GUNICORN_MAX_REQUESTS", 500)
max_requests_jitter = _env_int("GUNICORN_MAX_REQUESTS_JITTER", 50)
accesslog = "-"
errorlog = "-"
loglevel = os.environ.get("GUNICORN_LOG_LEVEL", "info")
