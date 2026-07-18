import logging
from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status

logger = logging.getLogger(__name__)


def standard_exception_handler(exc, context):
    response = exception_handler(exc, context)

    if response is not None:
        response.data = {
            "error": True,
            "detail": response.data.get("detail", response.data) if isinstance(response.data, dict) else response.data,
            "status_code": response.status_code,
        }
        return response
    logger.exception("Unhandled exception in view: %s", context.get("view"))
    return Response(
        {"error": True, "detail": "Internal server error. Please try again later.", "status_code": 500},
        status=status.HTTP_500_INTERNAL_SERVER_ERROR,
    )