from django.shortcuts import render
from django.shortcuts import get_object_or_404
from rest_framework import generics

from .models import ExpenseCategory, ExpenseCode
from .serializers import ExpenseCategorySerializer, ExpenseCodeSerializer

# Create your views here.
class CategoryListCreateView(generics.ListCreateAPIView):
    # DRF handles:
    # - GET: list all categories (/categories)
    # - POST: create a category (/categories)
    # - 400 if serializer validation fails on create
    # Note:
    # - 404 is not typically relevant here because this endpoint works on the collection,
    #   not a single category object lookup.
    queryset = ExpenseCategory.objects.all().order_by("id")
    serializer_class = ExpenseCategorySerializer

class CategoryUpdateView(generics.UpdateAPIView):
    # DRF handles:
    # - PUT: Updates the given category (/categories/{id})
    # - 404 if category does not exist
    # - 400 if serializer validation fails
    queryset = ExpenseCategory.objects.all()
    serializer_class = ExpenseCategorySerializer

class CategoryCodesListCreateView(generics.ListCreateAPIView):
    # The category is resolved from the URL and applied during create.
    # DRF handles:
    # - GET: list codes for a given category (/categories/{id}/codes)
    # - POST: create a new code under a given category (/categories/{id}/codes)
    # - 404 if the parent category does not exist via get_category()
    # - 400 if serializer validation fails on create
    serializer_class = ExpenseCodeSerializer

    def get_category(self) -> ExpenseCategory:
        # Resolves the parent category from the URL.
        # Returns 404 automatically if the category does not exist.
        return get_object_or_404(ExpenseCategory, pk=self.kwargs["id"])

    def get_queryset(self):
        category = self.get_category()
        return ExpenseCode.objects.filter(category=category).order_by("id")

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context["category"] = self.get_category()
        return context

    def perform_create(self, serializer):
        # Attach the new code to the category identified by the route parameter.
        serializer.save(category=self.get_category())

class CodeUpdateView(generics.UpdateAPIView):
    # DRF handles:
    # - PUT: update a specific expense code by primary key (/codes/{id})
    # - 404 if the expense code does not exist
    # - 400 if serializer validation fails during update
    queryset = ExpenseCode.objects.select_related("category").all()
    serializer_class = ExpenseCodeSerializer

    def get_serializer_context(self):
        # Passes the current code's category into the serializer so duplicate code
        # validation can be checked within the correct category during updates.
        context = super().get_serializer_context()
        code = self.get_object()
        context["category"] = code.category
        return context
