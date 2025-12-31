from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(['GET'])
def get_profile(request):
    """Return personal profile information."""
    return Response({
        'name': 'Ali Çolak',
        'title': 'Full Stack Developer',
        'bio': 'Yazılım geliştirici ve teknoloji meraklısı. React, Django ve Go ile projeler geliştiriyorum.',
        'skills': ['React', 'Django', 'Go', 'PostgreSQL', 'Docker'],
        'social': {
            'github': 'https://github.com/aliicolak',
            'linkedin': 'https://linkedin.com/in/aliicolak',
            'email': 'ali@example.com'
        }
    })


@api_view(['GET'])
def get_projects(request):
    """Return list of projects."""
    return Response([
        {
            'id': 1,
            'title': 'DeployHub',
            'description': 'GitHub deployment automation platform',
            'tech': ['Go', 'Angular', 'PostgreSQL'],
            'url': 'https://github.com/aliicolak/deployhub'
        },
        {
            'id': 2,
            'title': 'Portfolio Website',
            'description': 'Kişisel web sitesi',
            'tech': ['React', 'Django'],
            'url': '#'
        }
    ])


@api_view(['GET'])
def health_check(request):
    """Health check endpoint."""
    return Response({'status': 'ok', 'message': 'Backend is running!'})
