using System;
using System.Collections.Generic;

namespace DAS.Domain.Models;

public partial class Appointment
{
    public int Appointmentid { get; set; }

    public int? Doctorid { get; set; }

    public int? Patientid { get; set; }

    public DateOnly AppointmentDate { get; set; }

    public TimeOnly StartTime { get; set; }

    public TimeOnly EndTime { get; set; }

    public string? Status { get; set; }

    // public DateTime? CreatedAt { get; set; } // Commented out - column doesn't exist in DB
    // public DateTime? UpdatedAt { get; set; } // Commented out - column doesn't exist in DB

    public string? Notes { get; set; }

    public virtual ICollection<AppointmentHistory> AppointmentHistories { get; set; } = new List<AppointmentHistory>();

    public virtual Doctor? Doctor { get; set; }

    public virtual Patient? Patient { get; set; }
}
