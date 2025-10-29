using System;
using System.Collections.Generic;

namespace DAS.Domain.Models;

public partial class Doctor
{
    public int Doctorid { get; set; }

    public int? Userid { get; set; }

    public string? Firstname { get; set; }

    public string? Lastname { get; set; }

    public string? Specialization { get; set; }

    public string? Qualification { get; set; }

    public int? Yearsofexperience { get; set; }

    public decimal? Consultationfee { get; set; }

    public string? Gender { get; set; }

    public DateOnly? Dob { get; set; }

    public string? Phone { get; set; }

    public string? Address { get; set; }

    public TimeOnly? AvailabilityStart { get; set; }

    public TimeOnly? AvailabilityEnd { get; set; }

    public virtual ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();

    public virtual ICollection<DoctorAvailability> DoctorAvailabilities { get; set; } = new List<DoctorAvailability>();

    public virtual User? User { get; set; }
}
