from django.db import models

# Create your models here.

class ExpenseCategory(models.Model):
    name = models.CharField(max_length=255, unique=True)
    is_active = models.BooleanField(default=True)

    def __str__(self) -> str:
        return self.name

class ExpenseCode(models.Model):
    category = models.ForeignKey(
        ExpenseCategory,
        on_delete=models.CASCADE,
        related_name="codes",
    )
    code = models.CharField(max_length=100)
    description = models.TextField(blank=True, default="")
    is_active = models.BooleanField(default=True)

    class Meta:
        unique_together = ("category", "code")
        ordering = ["id"]

    def __str__(self) -> str:
        return f"{self.category.name} - {self.code}"
