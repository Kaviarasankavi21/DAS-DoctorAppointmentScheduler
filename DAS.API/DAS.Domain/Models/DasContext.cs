using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace DAS.Domain.Models;

public partial class DasContext : DbContext
{
    public DasContext()
    {
    }

    public DasContext(DbContextOptions<DasContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Appointment> Appointments { get; set; }

    public virtual DbSet<AppointmentHistory> AppointmentHistories { get; set; }

    public virtual DbSet<Doctor> Doctors { get; set; }

    public virtual DbSet<DoctorAvailability> DoctorAvailabilities { get; set; }

    public virtual DbSet<Patient> Patients { get; set; }

    public virtual DbSet<User> Users { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
#warning To protect potentially sensitive information in your connection string, you should move it out of source code. You can avoid scaffolding the connection string by using the Name= syntax to read it from configuration - see https://go.microsoft.com/fwlink/?linkid=2131148. For more guidance on storing connection strings, see https://go.microsoft.com/fwlink/?LinkId=723263.
        => optionsBuilder.UseNpgsql("Host=localhost;Port=5432;Database=DAS;Username=postgres;Password=root");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Appointment>(entity =>
        {
            entity.HasKey(e => e.Appointmentid).HasName("appointments_pkey");

            entity.ToTable("appointments");

            entity.Property(e => e.Appointmentid).HasColumnName("appointmentid");
            entity.Property(e => e.AppointmentDate).HasColumnName("appointment_date");
            // entity.Property(e => e.CreatedAt) - Removed: column doesn't exist in database
            //     .HasDefaultValueSql("CURRENT_TIMESTAMP")
            //     .HasColumnType("timestamp without time zone")
            //     .HasColumnName("created_at");
            entity.Property(e => e.Doctorid).HasColumnName("doctorid");
            entity.Property(e => e.EndTime).HasColumnName("end_time");
            entity.Property(e => e.Notes).HasColumnName("notes");
            entity.Property(e => e.Patientid).HasColumnName("patientid");
            entity.Property(e => e.StartTime).HasColumnName("start_time");
            entity.Property(e => e.Status)
                .HasMaxLength(50)
                .HasDefaultValueSql("'Pending'::character varying")
                .HasColumnName("status");
            // entity.Property(e => e.UpdatedAt) - Removed: column doesn't exist in database
            //     .HasDefaultValueSql("CURRENT_TIMESTAMP")
            //     .HasColumnType("timestamp without time zone")
            //     .HasColumnName("updated_at");

            entity.HasOne(d => d.Doctor).WithMany(p => p.Appointments)
                .HasForeignKey(d => d.Doctorid)
                .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("appointments_doctorid_fkey");

            entity.HasOne(d => d.Patient).WithMany(p => p.Appointments)
                .HasForeignKey(d => d.Patientid)
                .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("appointments_patientid_fkey");
        });

        modelBuilder.Entity<AppointmentHistory>(entity =>
        {
            entity.HasKey(e => e.Historyid).HasName("appointment_history_pkey");

            entity.ToTable("appointment_history");

            entity.Property(e => e.Historyid).HasColumnName("historyid");
            entity.Property(e => e.Action)
                .HasMaxLength(15)
                .HasColumnName("action");
            entity.Property(e => e.ActionDate)
                .HasDefaultValueSql("CURRENT_TIMESTAMP")
                .HasColumnType("timestamp with time zone")
                .HasColumnName("action_date");
            entity.Property(e => e.Appointmentid).HasColumnName("appointmentid");
            entity.Property(e => e.Remarks).HasColumnName("remarks");

            entity.HasOne(d => d.Appointment).WithMany(p => p.AppointmentHistories)
                .HasForeignKey(d => d.Appointmentid)
                .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("appointment_history_appointmentid_fkey");
        });

        modelBuilder.Entity<Doctor>(entity =>
        {
            entity.HasKey(e => e.Doctorid).HasName("doctors_pkey");

            entity.ToTable("doctors");

            entity.Property(e => e.Doctorid).HasColumnName("doctorid");
            entity.Property(e => e.Address).HasColumnName("address");
            entity.Property(e => e.AvailabilityEnd).HasColumnName("availability_end");
            entity.Property(e => e.AvailabilityStart).HasColumnName("availability_start");
            entity.Property(e => e.Consultationfee)
                .HasPrecision(10, 2)
                .HasColumnName("consultationfee");
            entity.Property(e => e.Dob).HasColumnName("dob");
            entity.Property(e => e.Firstname)  // ✅ Map to model property
                .HasMaxLength(10)
                .HasColumnName("firstname");
            entity.Property(e => e.Gender)
                .HasMaxLength(6)
                .HasColumnName("gender");
            entity.Property(e => e.Lastname)  // ✅ Map to model property
                .HasMaxLength(10)
                .HasColumnName("lastname");
            entity.Property(e => e.Phone)
                .HasMaxLength(10)
                .HasColumnName("phone");
            entity.Property(e => e.Qualification)
                .HasMaxLength(5)
                .HasColumnName("qualification");
            entity.Property(e => e.Specialization)
                .HasMaxLength(10)
                .HasColumnName("specialization");
            entity.Property(e => e.Userid).HasColumnName("userid");
            entity.Property(e => e.Yearsofexperience).HasColumnName("yearsofexperience");

            entity.HasOne(d => d.User).WithMany(p => p.Doctors)
                .HasForeignKey(d => d.Userid)
                .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("doctors_userid_fkey");
        });

        modelBuilder.Entity<DoctorAvailability>(entity =>
        {
            entity.HasKey(e => e.Availabilityid).HasName("doctor_availability_pkey");

            entity.ToTable("doctor_availability");

            entity.Property(e => e.Availabilityid).HasColumnName("availabilityid");
            entity.Property(e => e.AvailableDate).HasColumnName("available_date");
            entity.Property(e => e.Doctorid).HasColumnName("doctorid");
            entity.Property(e => e.EndTime).HasColumnName("end_time");
            entity.Property(e => e.IsAvailable)
                .HasDefaultValue(true)
                .HasColumnName("is_available");
            entity.Property(e => e.StartTime).HasColumnName("start_time");

            entity.HasOne(d => d.Doctor).WithMany(p => p.DoctorAvailabilities)
                .HasForeignKey(d => d.Doctorid)
                .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("doctor_availability_doctorid_fkey");
        });

        modelBuilder.Entity<Patient>(entity =>
        {
            entity.HasKey(e => e.Patientid).HasName("patients_pkey");

            entity.ToTable("patients");

            entity.Property(e => e.Patientid).HasColumnName("patientid");
            entity.Property(e => e.Address).HasColumnName("address");
            entity.Property(e => e.BloodGroup)
                .HasMaxLength(10)
                .HasColumnName("blood_group");
            // entity.Property(e => e.Dob).HasColumnName("dob"); - Removed: column doesn't exist in database
            entity.Property(e => e.EmergencyContact)
                .HasMaxLength(10)
                .HasColumnName("emergency_contact");
            entity.Property(e => e.FirstName)  // ✅ Map to model property
                .HasMaxLength(7)
                .HasColumnName("firstname");
            entity.Property(e => e.Gender)
                .HasMaxLength(6)
                .HasColumnName("gender");
            entity.Property(e => e.LastName)  // ✅ Map to model property
                .HasMaxLength(6)
                .HasColumnName("lastname");
            entity.Property(e => e.Phone)
                .HasMaxLength(10)
                .HasColumnName("phone");
            entity.Property(e => e.Userid).HasColumnName("userid");
            // entity.Property(e => e.Email).HasColumnName("email"); - Removed: column doesn't exist in patients table
            // entity.Property(e => e.RegistrationDate).HasColumnName("registration_date"); - Removed: column doesn't exist in database
            // entity.Property(e => e.CreatedAt) - Removed: column doesn't exist in database
            //     .HasDefaultValueSql("CURRENT_TIMESTAMP")
            //     .HasColumnType("timestamp without time zone")
            //     .HasColumnName("created_at");

            entity.HasOne(d => d.User).WithMany(p => p.Patients)
                .HasForeignKey(d => d.Userid)
                .OnDelete(DeleteBehavior.Cascade)
                .HasConstraintName("patients_userid_fkey");
        });

        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(e => e.Userid).HasName("users_pkey");

            entity.ToTable("users");

            entity.HasIndex(e => e.Email, "users_email_key").IsUnique();

            entity.HasIndex(e => e.Username, "users_username_key").IsUnique();

            entity.Property(e => e.Userid)
                .ValueGeneratedOnAdd()
                .HasColumnName("userid");
            entity.Property(e => e.Address).HasColumnName("address");
            entity.Property(e => e.CreatedAt)
                .HasColumnType("timestamp with time zone")
                .HasColumnName("created_at")
                .ValueGeneratedOnAdd(); // Let database generate this value

            entity.Property(e => e.Dateofbirth).HasColumnName("dateofbirth");
            entity.Property(e => e.Email)
                .HasMaxLength(100)
                .HasColumnName("email");
            entity.Property(e => e.Fullname)
                .HasMaxLength(100)
                .HasColumnName("fullname");
            entity.Property(e => e.Gender)
                .HasMaxLength(6)
                .HasColumnName("gender");
            entity.Property(e => e.Isactive)
                .HasDefaultValue(true)
                .HasColumnName("isactive");
            entity.Property(e => e.Isdeleted)
                .HasDefaultValue(false)
                .HasColumnName("isdeleted");
            entity.Property(e => e.Password)
                .HasMaxLength(256) // allow hashed passwords
                .HasColumnName("password");
            entity.Property(e => e.Phonenumber)
                .HasMaxLength(15)
                .HasColumnName("phonenumber");
            entity.Property(e => e.Role)
                .HasMaxLength(20)
                .HasColumnName("role");
            entity.Property(e => e.UpdatedAt)
                .HasColumnType("timestamp with time zone")
                .HasColumnName("updated_at")
                .ValueGeneratedOnAddOrUpdate(); // Let database generate this value
            entity.Property(e => e.Username)
                .HasMaxLength(50)
                .HasColumnName("username");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
