"""API routes for expense categories and expense codes."""
from django.urls import path

from .views import (
    CategoryCodesListCreateView,
    CategoryListCreateView,
    CategoryUpdateView,
    CodeUpdateView,
)

urlpatterns = [
    path("categories", CategoryListCreateView.as_view(), name="categories-list-create"),
    path("categories/<int:pk>", CategoryUpdateView.as_view(), name="category-update"),
    path("categories/<int:id>/codes", CategoryCodesListCreateView.as_view(), name="category-codes-list-create"),
    path("codes/<int:pk>", CodeUpdateView.as_view(), name="code-update"),
]
