from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ("api", "0005_alter_scheme_featured"),
    ]

    operations = [
        migrations.AddField(
            model_name="headline",
            name="slot",
            field=models.CharField(
                choices=[("side", "सुर्खियों में"), ("hero1", "हीरो कार्ड 1"), ("hero2", "हीरो कार्ड 2")],
                default="side",
                help_text="हीरो कार्ड 1 होम का बड़ा ऊपर वाला कार्ड है। हीरो कार्ड 2 उसके ठीक नीचे वाला कार्ड है। लिंक किसी योजना का हो, जैसे /yojana/pm-kisan/।",
                max_length=12,
                verbose_name="कहाँ दिखाएँ",
            ),
        ),
    ]
