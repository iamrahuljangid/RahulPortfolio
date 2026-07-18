from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    ProjectViewSet, SubjectViewSet, StudyNoteViewSet,
    SkillViewSet, ExperienceViewSet, AboutViewSet,
    EducationViewSet, CertificationViewSet, ContactViewSet
)
from .views import ChatBotView

# The DefaultRouter automatically maps all HTTP methods (GET, POST, etc.) for us
router = DefaultRouter()
router.register(r'projects', ProjectViewSet)
router.register(r'subjects', SubjectViewSet)
router.register(r'notes', StudyNoteViewSet)
router.register(r'skills', SkillViewSet)
router.register(r'experience', ExperienceViewSet)
router.register(r'about', AboutViewSet)
router.register(r'education', EducationViewSet)
router.register(r'certifications', CertificationViewSet)
router.register(r'contact', ContactViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('chat/', ChatBotView.as_view(), name='chatbot'),
]