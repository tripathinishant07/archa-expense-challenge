from rest_framework import serializers

from .models import ExpenseCategory, ExpenseCode

class ExpenseCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = ExpenseCategory
        fields = ["id", "name", "is_active"]

    def validate_name(self, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError("Category name cannot be empty.")
        return cleaned

class ExpenseCodeSerializer(serializers.ModelSerializer):
    category = serializers.PrimaryKeyRelatedField(read_only=True)
    class Meta:
        model = ExpenseCode
        fields = ["id", "category", "code", "description", "is_active"]

    def validate_code(self, value: str) -> str:
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError("Code cannot be empty.")
        return cleaned

    def validate(self, attrs):
        instance = getattr(self, "instance", None)
        category = self.context.get("category") or getattr(instance, "category", None)
        code = attrs.get("code") or getattr(instance, "code", None)

        if category and code:
            existing = ExpenseCode.objects.filter(category=category, code=code)
            if instance:
                existing = existing.exclude(pk=instance.pk)
            if existing.exists():
                raise serializers.ValidationError(
                    {"code": "This code already exists in the selected category."}
                )
        return attrs
