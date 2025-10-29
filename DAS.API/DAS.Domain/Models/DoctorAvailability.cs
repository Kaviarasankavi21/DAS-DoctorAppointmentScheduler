using System;
using System.Collections.Generic;

namespace DAS.Domain.Models;

public partial class DoctorAvailability
{
    public int Availabilityid { get; set; }

    public int? Doctorid { get; set; }

    public DateOnly AvailableDate { get; set; }

    public TimeOnly StartTime { get; set; }

    public TimeOnly EndTime { get; set; }

    public bool? IsAvailable { get; set; }

    public virtual Doctor? Doctor { get; set; }
}
