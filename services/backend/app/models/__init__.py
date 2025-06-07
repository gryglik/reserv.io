# TODO: replace imports in tests and routes with the up-to-date way
# See routes/schedule.py for reference

# Left for backward compatibility but the later imports are more straithforward
from . import timeslot  # noqa: F401
from . import availability  # noqa: F401
from . import permissions  # noqa: F401
from . import user  # noqa: F401
from . import client  # noqa: F401
from . import service_type  # noqa: F401
from . import salon  # noqa: F401
from . import owner  # noqa: F401
from . import address  # noqa: F401
from . import service  # noqa: F401
from . import specialist  # noqa: F401
from . import appointment  # noqa: F401
from . import offer  # noqa: F401
from . import image  # noqa: F401
from . import images  # noqa: F401

from .appointment import Appointment  # noqa: F401
from .timeslot import Timeslot  # noqa: F401
from .availability import Availability  # noqa: F401
from .permissions import Permissions  # noqa: F401
from .user import User  # noqa: F401
from .client import Client  # noqa: F401
from .service_type import ServiceType  # noqa: F401
from .salon import Salon  # noqa: F401
from .owner import Owner  # noqa: F401
from .address import Address  # noqa: F401
from .service import Service  # noqa: F401
from .specialist import Specialist  # noqa: F401
from .offer import Offer  # noqa: F401
from .image import Image  # noqa: F401
from .images import Images  # noqa: F401
