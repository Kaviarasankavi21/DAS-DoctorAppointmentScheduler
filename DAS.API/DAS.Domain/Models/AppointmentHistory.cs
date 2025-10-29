using System;
using System.Collections.Generic;

namespace DAS.Domain.Models;

public partial class AppointmentHistory
{
    public int Historyid { get; set; }

    public int? Appointmentid { get; set; }

    public string? Action { get; set; }

    public DateTime? ActionDate { get; set; }

    public string? Remarks { get; set; }

    public virtual Appointment? Appointment { get; set; }
}
