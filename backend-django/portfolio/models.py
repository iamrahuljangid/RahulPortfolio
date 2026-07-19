from django.db import models
from django.conf import settings
from django.core.files.storage import FileSystemStorage

if not settings.DEBUG:
    from cloudinary_storage.storage import RawMediaCloudinaryStorage
    pdf_storage = RawMediaCloudinaryStorage()
else:
    pdf_storage = FileSystemStorage()


class Project(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='project_images/', blank=True, null=True)
    technologies = models.CharField(max_length=500, blank=True, null=True,
        help_text="Comma-separated: Django, React, PostgreSQL")
    github_link = models.URLField(blank=True, null=True)
    live_link = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

    class Meta:
        ordering = ['-created_at']


class Subject(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name


class StudyNote(models.Model):
    title = models.CharField(max_length=200)
    subject = models.ForeignKey(Subject, on_delete=models.CASCADE, related_name='notes')
    pdf_file = models.FileField(upload_to='study_notes/', storage=pdf_storage)   # 🚀 FIX
    upload_date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} ({self.subject.name})"


class Skill(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=100, blank=True, null=True,
        help_text="e.g., Frontend Development, Programming Languages, Backend Development, Cloud & Deployment")
    icon = models.CharField(
        max_length=50,
        blank=True,
        null=True,
        default='',
        help_text="Enter react-icons name: SiReact, SiDjango, SiDocker, FaJava, etc. Or leave blank."
    )

    def __str__(self):
        return f"{self.name} ({self.category})"

    class Meta:
        ordering = ['category', 'name']


class Experience(models.Model):
    title = models.CharField(max_length=200)
    company = models.CharField(max_length=200)
    start_date = models.DateField()
    end_date = models.DateField(blank=True, null=True,
        help_text="Leave blank if this is your current job")
    description = models.TextField()
    highlights = models.TextField(blank=True, null=True, default='',
        help_text="Enter each highlight on a new line:\nBuilt REST APIs\nReduced load time by 40%")
    tech_stack = models.CharField(max_length=500, blank=True, null=True, default='',
        help_text="Comma-separated: Django, React, PostgreSQL")

    def __str__(self):
        return f"{self.title} at {self.company}"

    class Meta:
        ordering = ['-start_date']

class About(models.Model):
    bio = models.TextField()
    location = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True, null=True, default='',
        help_text="e.g., +91 8890004824")
    github_url = models.URLField(blank=True, null=True, default='',
        help_text="e.g., https://github.com/iamrahuljangid")
    linkedin_url = models.URLField(blank=True, null=True, default='',
        help_text="e.g., https://www.linkedin.com/in/rahul-kumar-jangid-b85697179/")
    leetcode_url = models.URLField(blank=True, null=True, default='',
        help_text="e.g., https://leetcode.com/yourusername")
    instagram_url = models.URLField(blank=True, null=True, default='', 
        help_text="e.g., https://instagram.com/yourhandle")
    facebook_url = models.URLField(blank=True, null=True, default='', 
        help_text="e.g., https://facebook.com/yourprofile")
    youtube_url = models.URLField(blank=True, null=True, default='', 
        help_text="e.g., https://youtube.com/@yourchannel")
    x_url = models.URLField(blank=True, null=True, default='', 
        help_text="e.g., https://x.com/yourhandle")
    github_icon = models.ImageField(upload_to='social_icons/', blank=True, null=True)
    linkedin_icon = models.ImageField(upload_to='social_icons/', blank=True, null=True)
    facebook_icon = models.ImageField(upload_to='social_icons/', blank=True, null=True)
    instagram_icon = models.ImageField(upload_to='social_icons/', blank=True, null=True)
    youtube_icon = models.ImageField(upload_to='social_icons/', blank=True, null=True)
    whatsapp_icon = models.ImageField(upload_to='social_icons/', blank=True, null=True)
    gmail_icon = models.ImageField(upload_to='social_icons/', blank=True, null=True)
    x_icon = models.ImageField(upload_to='social_icons/', blank=True, null=True)
    core_areas = models.CharField(max_length=500, blank=True, null=True, default='',
        help_text="Comma-separated: Full Stack Dev, AI Tools, Prompt Engineering")
    philosophy = models.TextField(blank=True, null=True, default='',
        help_text="Your work philosophy   e.g., I believe clean code is...")
    background = models.TextField(blank=True, null=True, default='',
        help_text="Your background   e.g., I started coding at...")
    website_tech_stack = models.CharField(max_length=500, blank=True, null=True,
        default='React.js, Tailwind CSS, Framer Motion, GSAP, Django REST, PostgreSQL',
        help_text="Comma-separated technologies used to build this portfolio")
    resume = models.FileField(upload_to='resumes/', blank=True, null=True, storage=pdf_storage,   # 🚀 FIX
        help_text="Upload your PDF resume")



    class Meta:
        verbose_name_plural = "About"

    def __str__(self):
        return f"About   {self.email}"


class Education(models.Model):
    degree = models.CharField(max_length=200,
        help_text="e.g., B.Tech Computer Science")
    institution = models.CharField(max_length=200,
        help_text="e.g., ABC University")
    duration = models.CharField(max_length=100,
        help_text="e.g., 2022 - 2026")
    score = models.CharField(max_length=100, blank=True, null=True,
        help_text="e.g., CGPA: 8.5 / 10")

    def __str__(self):
        return f"{self.degree}   {self.institution}"

    class Meta:
        verbose_name_plural = "Education"


class Certification(models.Model):
    name = models.CharField(max_length=200)
    issuer = models.CharField(max_length=200)
    credential_url = models.URLField(blank=True, null=True)
    date_issued = models.DateField(blank=True, null=True)

    def __str__(self):
        return f"{self.name}   {self.issuer}"

    class Meta:
        ordering = ['-date_issued']
        verbose_name_plural = "Certifications"


class Contact(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    subject = models.CharField(max_length=200, blank=True, null=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Message from {self.name} ({self.created_at.strftime('%d %b %Y')})"

    class Meta:
        ordering = ['-created_at']
        verbose_name_plural = "Contact Messages"