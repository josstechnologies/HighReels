import {Pressable, View} from 'react-native';
import {LAYOUTS, type LayoutType} from '@/constants/layout';
import {useCreateCameraStore} from '@/store/createCameraStore';

export function LayoutPicker() {
  const activeLayout = useCreateCameraStore((s) => s.activeLayout);
  const selectLayout = useCreateCameraStore((s) => s.selectLayout);

  return (
    <View className="mb-4 w-full px-4">
      <View className="flex-row justify-between rounded-full bg-[#E5E5E5] px-2 py-2">
        {LAYOUTS.map((item) => {
          const isActive = item.id === activeLayout;
          const Icon = item.icon;
          return (
            <Pressable
              key={item.id}
              onPress={() => selectLayout(item.id as LayoutType)}
              className={`h-11 flex-1 items-center justify-center rounded-full ${isActive ? 'bg-black' : ''}`}>
              <Icon width={24} height={24} color={isActive ? '#FFF' : '#000'} />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
