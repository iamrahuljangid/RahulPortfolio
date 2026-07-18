import os
import logging
import requests
from dotenv import load_dotenv
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework import viewsets
from rest_framework.throttling import AnonRateThrottle, ScopedRateThrottle
from rest_framework.permissions import AllowAny

#Load environment variables from .env file
load_dotenv()

logger = logging.getLogger(__name__)

from .models import (
    Project, Subject, StudyNote, Skill, Experience, About, 
    Education, Certification, Contact
)
from .serializers import (
    ProjectSerializer, SubjectSerializer, StudyNoteSerializer, 
    SkillSerializer, ExperienceSerializer, AboutSerializer, 
    EducationSerializer, CertificationSerializer, ContactSerializer
)
from .permissions import IsAdminOrReadOnly, AllowCreateOnly

class ChatBotView(APIView):

    permission_classes = [AllowAny]

    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'chatbot'

    def post(self, request):
        user_message = request.data.get("message")

        if not user_message:
            return Response({"error": "Message is required"}, status=status.HTTP_400_BAD_REQUEST)

        if len(user_message) > 1000:
            return Response(
                {"error": "Message is too long (max 1000 characters)."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Securely fetch API key from .env file
        GROQ_API_KEY = os.getenv("GROQ_API_KEY") 

        if not GROQ_API_KEY:
            logger.error("GROQ_API_KEY not found in .env file!")
            return Response({"error": "API Key is missing on the server."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

        headers = {
            "Authorization": f"Bearer {GROQ_API_KEY}",
            "Content-Type": "application/json"
        }
        
        payload = {
            "model": "llama-3.1-8b-instant", 
            "messages": [
                {
                    "role": "system", 
                    "content": "You are Rahul Kumar Jangid's AI portfolio assistant. You are polite, professional, and your job is to answer questions about his skills (React, Django, Python, PostgreSQL), experience, and projects. Keep answers concise."
                },
                {
                    "role": "user", 
                    "content": user_message
                }
            ]
        }
        
        try:
            api_response = requests.post(
                "https://api.groq.com/openai/v1/chat/completions",
                headers=headers,
                json=payload,
                timeout=10,
            )
            api_data = api_response.json()
            
            # Smart Error Handling for invalid API Keys or quota limits
            if 'error' in api_data:
                logger.error("GROQ API REJECTED REQUEST: %s", api_data['error'])
                return Response({"error": "AI configuration error. Check server logs."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
            
            # Extracting the AI's reply
            reply = api_data['choices'][0]['message']['content']
            return Response({"reply": reply}, status=status.HTTP_200_OK)
            
        except requests.exceptions.Timeout:
            logger.error("GROQ API request timed out.")
            return Response({"error": "AI service timed out. Please try again."}, status=status.HTTP_504_GATEWAY_TIMEOUT)
        except KeyError:
            logger.error("JSON PARSING ERROR. API Sent: %s", api_data)
            return Response({"error": "Invalid response format from AI."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
        except Exception as e:
            logger.exception("SERVER ERROR in ChatBotView")
            return Response({"error": "System offline or rate limit reached."}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

# MODEL VIEWSETS (Tumhara existing data logic)

class ProjectViewSet(viewsets.ModelViewSet):
    # 🚀 FIX: explicit read-only-for-public permission (was fully open before)
    queryset = Project.objects.all().order_by("-created_at")
    serializer_class = ProjectSerializer
    permission_classes = [IsAdminOrReadOnly]

class SubjectViewSet(viewsets.ModelViewSet):
    queryset = Subject.objects.all()
    serializer_class = SubjectSerializer
    permission_classes = [IsAdminOrReadOnly]

class StudyNoteViewSet(viewsets.ModelViewSet):
    queryset = StudyNote.objects.all().order_by("-upload_date")
    serializer_class = StudyNoteSerializer
    permission_classes = [IsAdminOrReadOnly]

class SkillViewSet(viewsets.ModelViewSet):
    queryset = Skill.objects.all().order_by("category", "name")
    serializer_class = SkillSerializer
    permission_classes = [IsAdminOrReadOnly]

class ExperienceViewSet(viewsets.ModelViewSet):
    queryset = Experience.objects.all().order_by("-start_date")
    serializer_class = ExperienceSerializer
    permission_classes = [IsAdminOrReadOnly]

class AboutViewSet(viewsets.ModelViewSet):
    queryset = About.objects.all()
    serializer_class = AboutSerializer
    permission_classes = [IsAdminOrReadOnly]

class EducationViewSet(viewsets.ModelViewSet):
    queryset = Education.objects.all()
    serializer_class = EducationSerializer
    permission_classes = [IsAdminOrReadOnly]

class CertificationViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Certification.objects.all()
    serializer_class = CertificationSerializer
    permission_classes = [IsAdminOrReadOnly]

class ContactViewSet(viewsets.ModelViewSet):
    queryset = Contact.objects.all().order_by("-created_at")
    serializer_class = ContactSerializer
    permission_classes = [AllowCreateOnly]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = 'contact'