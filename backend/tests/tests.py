from django.test import TestCase
from rest_framework import status
from rest_framework.test import APITestCase

from expenses.models import ExpenseCategory

# Create your tests here.
class CategoryApiTests(APITestCase):
    """Selective API tests covering one success path and one validation failure."""

    def test_create_category_success(self):
        payload = {"name": "Software", "is_active": True}

        response = self.client.post("/categories", payload, format="json")

        assert response.status_code == status.HTTP_201_CREATED
        assert response.data["name"] == "Software"
        assert ExpenseCategory.objects.filter(name="Software").exists()

    def test_create_category_failure_empty_name(self):
        payload = {"name": "   ", "is_active": True}

        response = self.client.post("/categories", payload, format="json")

        assert response.status_code == status.HTTP_400_BAD_REQUEST
        assert "name" in response.data
