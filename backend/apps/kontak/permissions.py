from rest_framework.permissions import BasePermission, SAFE_METHODS


class KontakPermission(BasePermission):

    def has_permission(self, request, view):
        user = request.user

        # Pengunjung boleh mengirim pesan.
        if request.method == "POST":
            return True

        # Hanya ADMIN dan EDITOR yang boleh mengelola pesan.
        return (
            user.is_authenticated
            and user.role in ["ADMIN", "EDITOR"]
        )