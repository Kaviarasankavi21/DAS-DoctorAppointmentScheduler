using DAS.Domain.Models;
using DAS.Infrastructure.RepositoryImplementation;
using DAS.Infrastructure.RepositoryInterface;
using DAS.Service.Implementations;
using DAS.Service.Interfaces;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace DAS.Service
{
    public static class DependencyInjection
    {
        public static IServiceCollection AddDasServices(this IServiceCollection services)
        {
            // DbContext uses OnConfiguring connection string in DasContext
            services.AddDbContext<DasContext>();

            // Repositories
            services.AddScoped<IDoctorRepository, DoctorImplementationRepository>();
            services.AddScoped<IPatientRepository, PatientImplementationRepository>();
            services.AddScoped<IAppointmentRepository, AppointmentImplementationRepository>();
            services.AddScoped<IDoctorAvailabilityRepository, DoctorAvailabilityImplementationRepository>();
            services.AddScoped<IAppointmentHistoryRepository, AppointmentHistoryImplementationRepository>();
            services.AddScoped<IUserRepository, UserImplementationRepository>();
            services.AddScoped<IAuthRepository, AuthImplementationRepository>();

            // Services
            services.AddScoped<IDoctorService, DoctorService>();
            services.AddScoped<IPatientService, PatientService>();
            services.AddScoped<IAppointmentService, AppointmentService>();
            services.AddScoped<IDoctorAvailabilityService, DoctorAvailabilityService>();
            services.AddScoped<IAppointmentHistoryService, AppointmentHistoryService>();
            services.AddScoped<IUserService, UserService>();
            services.AddScoped<IAuthService, AuthService>();

            return services;
        }
    }
}
