def generate_invitations(template, attendees):
    """Generate invitation files from a template and attendee list."""
    if not isinstance(template, str):
        print("Invalid input type: template must be a string.")
        return
    if not isinstance(attendees, list) or not all(
            isinstance(attendee, dict) for attendee in attendees):
        print("Invalid input type: attendees must be a list of dictionaries.")
        return
    if not template:
        print("Template is empty, no output files generated.")
        return
    if not attendees:
        print("No data provided, no output files generated.")
        return
    for index, attendee in enumerate(attendees, start=1):
        invitation = template
        for key in ("name", "event_title", "event_date", "event_location"):
            value = attendee.get(key)
            if value is None:
                value = "N/A"
            invitation = invitation.replace("{" + key + "}", str(value))
        filename = "output_{}.txt".format(index)
        try:
            with open(filename, "w") as output_file:
                output_file.write(invitation)
        except OSError as error:
            print("Error writing {}: {}".format(filename, error))
