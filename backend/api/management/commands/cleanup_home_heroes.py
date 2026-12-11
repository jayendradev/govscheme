from django.core.management.base import BaseCommand

from api.home_slots import cleanup_home_duplicates


class Command(BaseCommand):
    help = "हीरो 1/2 पर एक-एक कार्ड; हीरो लिंक सुर्खियों से हटाएँ; डुप्लिकेट साफ़ करें।"

    def handle(self, *args, **options):
        stats = cleanup_home_duplicates()
        self.stdout.write(
            self.style.SUCCESS(
                f"हीरो अतिरिक्त: {stats['hero_extras']}, क्रॉस हटाए: {stats['cross']}, "
                f"सुर्खी डुप्लिकेट: {stats['side_dupes']}, बड़ी योजना डुप्लिकेट: {stats['major_dupes']}"
            )
        )
