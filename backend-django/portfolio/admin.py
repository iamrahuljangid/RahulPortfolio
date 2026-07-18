from django.contrib import admin
from .models import Project, Subject, StudyNote, Skill, Experience, About, Education, Certification, Contact

@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display    = ('name', 'email', 'subject', 'created_at')
    list_filter     = ('created_at',)
    search_fields   = ('name', 'email', 'subject')
    ordering        = ('-created_at',)
    readonly_fields = ('name', 'email', 'subject', 'message', 'created_at')

    def has_add_permission(self, request):
        return False

@admin.register(Certification)
class CertificationAdmin(admin.ModelAdmin):
    list_display  = ('name', 'issuer', 'date_issued')
    list_filter   = ('issuer',)
    search_fields = ('name', 'issuer')
    ordering      = ('-date_issued',)

admin.site.register(Project)
admin.site.register(Subject)
admin.site.register(StudyNote)
admin.site.register(Skill)
admin.site.register(Experience)
admin.site.register(About)
admin.site.register(Education)