from django.core.management.base import BaseCommand

from expenses.models import ExpenseCategory, ExpenseCode

class Command(BaseCommand):
    """Seed local demo data for categories and expense codes."""

    help = "Seed local demo data"

    def handle(self, *args, **options):
        # Small deterministic dataset for local testing and demo flows.
        categories_data = [
            {
                "name": "Travel",
                "is_active": True,
                "codes": [
                    {"code": "FLIGHT", "description": "Flights and airfare", "is_active": True},
                    {"code": "HOTEL", "description": "Accommodation expenses", "is_active": True},
                ],
            },
            {
                "name": "Meals",
                "is_active": True,
                "codes": [
                    {"code": "TEAM_LUNCH", "description": "Team lunch expenses", "is_active": True},
                    {"code": "CLIENT_DINNER", "description": "Client dinner", "is_active": False},
                ],
            },
            {
                "name": "Office",
                "is_active": False,
                "codes": [
                    {"code": "SUPPLIES", "description": "Office supplies", "is_active": True},
                ],
            },
        ]

        for category_data in categories_data:
            category, _ = ExpenseCategory.objects.get_or_create(
                name=category_data["name"],
                defaults={"is_active": category_data["is_active"]},
            )

            for code_data in category_data["codes"]:
                ExpenseCode.objects.get_or_create(
                    category=category,
                    code=code_data["code"],
                    defaults={
                        "description": code_data["description"],
                        "is_active": code_data["is_active"],
                    },
                )

        self.stdout.write(self.style.SUCCESS("Seed data created successfully."))
