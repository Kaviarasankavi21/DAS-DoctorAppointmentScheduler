using System;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace DAS.API.Serialization
{
    public sealed class DateOnlyJsonConverter : JsonConverter<DateOnly>
    {
        private const string Format = "yyyy-MM-dd";

        public override DateOnly Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
        {
            if (reader.TokenType == JsonTokenType.String)
            {
                var str = reader.GetString();
                if (DateOnly.TryParse(str, out var value))
                    return value;
                if (DateTime.TryParse(str, out var dt))
                    return DateOnly.FromDateTime(dt);
            }
            throw new JsonException($"Invalid DateOnly format. Expected '{Format}'.");
        }

        public override void Write(Utf8JsonWriter writer, DateOnly value, JsonSerializerOptions options)
        {
            writer.WriteStringValue(value.ToString(Format));
        }
    }

    public sealed class NullableDateOnlyJsonConverter : JsonConverter<DateOnly?>
    {
        private const string Format = "yyyy-MM-dd";

        public override DateOnly? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
        {
            if (reader.TokenType == JsonTokenType.Null) return null;
            if (reader.TokenType == JsonTokenType.String)
            {
                var str = reader.GetString();
                if (string.IsNullOrWhiteSpace(str)) return null;
                if (DateOnly.TryParse(str, out var value))
                    return value;
                if (DateTime.TryParse(str, out var dt))
                    return DateOnly.FromDateTime(dt);
            }
            throw new JsonException($"Invalid DateOnly format. Expected '{Format}'.");
        }

        public override void Write(Utf8JsonWriter writer, DateOnly? value, JsonSerializerOptions options)
        {
            if (value.HasValue)
                writer.WriteStringValue(value.Value.ToString(Format));
            else
                writer.WriteNullValue();
        }
    }

    public sealed class TimeOnlyJsonConverter : JsonConverter<TimeOnly>
    {
        private const string Format = "HH:mm:ss";
        private static readonly string[] SupportedFormats = new[] { "HH:mm:ss", "HH:mm", "H:mm:ss", "H:mm" };

        public override TimeOnly Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
        {
            if (reader.TokenType == JsonTokenType.String)
            {
                var str = reader.GetString();
                if (string.IsNullOrWhiteSpace(str))
                    return default;

                // Handle common invalid values that might be sent from frontend
                if (str.ToLower() == "string" || str.ToLower() == "null" || str.ToLower() == "undefined")
                {
                    Console.WriteLine($"TimeOnlyJsonConverter: Received invalid string value: '{str}'. Using default time.");
                    return default;
                }

                // Handle common default/empty time values
                if (str.ToLower() == "00:00:00" || str.ToLower() == "00:00")
                    return new TimeOnly(0, 0, 0);

                // Try parsing with multiple formats
                foreach (var format in SupportedFormats)
                {
                    if (TimeOnly.TryParseExact(str, format, out var value))
                        return value;
                }

                // Fallback to general parsing
                if (TimeOnly.TryParse(str, out var fallbackValue))
                    return fallbackValue;

                // Last resort: try parsing as DateTime
                if (DateTime.TryParse(str, out var dt))
                    return TimeOnly.FromDateTime(dt);

                // Log the problematic value for debugging
                Console.WriteLine($"TimeOnlyJsonConverter: Failed to parse '{str}' as TimeOnly. Expected formats: {string.Join(", ", SupportedFormats)}");
            }
            else if (reader.TokenType == JsonTokenType.Null)
            {
                return default;
            }
            throw new JsonException($"Invalid TimeOnly format. Expected formats: '{string.Join("', '", SupportedFormats)}'. Received: '{reader.GetString()}'");
        }

        public override void Write(Utf8JsonWriter writer, TimeOnly value, JsonSerializerOptions options)
        {
            writer.WriteStringValue(value.ToString(Format));
        }
    }

    public sealed class NullableTimeOnlyJsonConverter : JsonConverter<TimeOnly?>
    {
        private const string Format = "HH:mm:ss";
        private static readonly string[] SupportedFormats = new[] { "HH:mm:ss", "HH:mm", "H:mm:ss", "H:mm" };

        public override TimeOnly? Read(ref Utf8JsonReader reader, Type typeToConvert, JsonSerializerOptions options)
        {
            if (reader.TokenType == JsonTokenType.Null) return null;
            if (reader.TokenType == JsonTokenType.String)
            {
                var str = reader.GetString();
                if (string.IsNullOrWhiteSpace(str)) return null;

                // Handle common invalid values that might be sent from frontend
                if (str.ToLower() == "string" || str.ToLower() == "null" || str.ToLower() == "undefined")
                {
                    Console.WriteLine($"NullableTimeOnlyJsonConverter: Received invalid string value: '{str}'. Using null.");
                    return null;
                }

                // Handle common default/empty time values
                if (str.ToLower() == "00:00:00" || str.ToLower() == "00:00")
                    return new TimeOnly(0, 0, 0);

                // Try parsing with multiple formats
                foreach (var format in SupportedFormats)
                {
                    if (TimeOnly.TryParseExact(str, format, out var value))
                        return value;
                }

                // Fallback to general parsing
                if (TimeOnly.TryParse(str, out var fallbackValue))
                    return fallbackValue;

                // Last resort: try parsing as DateTime
                if (DateTime.TryParse(str, out var dt))
                    return TimeOnly.FromDateTime(dt);

                // Log the problematic value for debugging
                Console.WriteLine($"NullableTimeOnlyJsonConverter: Failed to parse '{str}' as TimeOnly. Expected formats: {string.Join(", ", SupportedFormats)}");
            }
            throw new JsonException($"Invalid TimeOnly format. Expected formats: '{string.Join("', '", SupportedFormats)}'. Received: '{reader.GetString()}'");
        }

        public override void Write(Utf8JsonWriter writer, TimeOnly? value, JsonSerializerOptions options)
        {
            if (value.HasValue)
                writer.WriteStringValue(value.Value.ToString(Format));
            else
                writer.WriteNullValue();
        }
    }
}
