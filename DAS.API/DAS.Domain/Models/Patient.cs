using System;
using System.Collections.Generic;

namespace DAS.Domain.Models;

public partial class Patient
{
    public int Patientid { get; set; }

    public int? Userid { get; set; }

    public string FirstName { get; set; } = string.Empty;

    public string LastName { get; set; } = string.Empty;

    public string? Gender { get; set; }

    // public DateOnly? Dob { get; set; } // Commented out - column doesn't exist in database

    public string? Phone { get; set; }

    public string? Address { get; set; }

    public string? BloodGroup { get; set; }

    public string? EmergencyContact { get; set; }

    public virtual ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();

    public virtual User? User { get; set; }
    // public string? Email { get; set; } // Commented out - column doesn't exist in patients table, should use User.Email
    // public DateOnly RegistrationDate { get; set; } // Commented out - column doesn't exist in database
    // public DateTime CreatedAt { get; set; } = DateTime.UtcNow; // Commented out - column doesn't exist in DB

}
